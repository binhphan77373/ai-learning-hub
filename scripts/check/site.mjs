import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { relative, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { legacyPath, localizedHref, routePath } from "../../src/scripts/core/routes.js";
import { replayPlan } from "../../src/scripts/guides/replay-gate.js";
import { buildTarget } from "../site/config.mjs";

const { directory, output: outputUrl, siteUrl } = buildTarget(process.argv[2]);
const output = fileURLToPath(outputUrl);
const root = new URL("https://roadmap.invalid/preview/");
const files = new Set(
  readdirSync(output, { recursive: true, withFileTypes: true })
    .filter((entry) => entry.isFile())
    .map((entry) =>
      relative(output, join(entry.parentPath ?? entry.path, entry.name))
        .split(sep)
        .join("/"),
    ),
);
const pages = [...files].filter((file) => file.endsWith("index.html"));
if (!pages.length) throw new Error(`Bản build không có trang HTML trong ${directory}/.`);
assert.ok(files.has("404.html"), "Bản build thiếu trang 404.");

const missing = new Map();
const outdated = new Map();
function checkLink(path, base, value) {
  let url = new URL(value.replaceAll("&amp;", "&"), base);
  if (url.pathname === "/_vercel/insights/script.js") return;
  // URL tuyệt đối của chính site (canonical, hreflang, Open Graph) được kiểm tra như liên kết nội bộ.
  if (url.href.startsWith(siteUrl)) url = new URL(url.href.slice(siteUrl.length), root);
  if (url.origin !== root.origin) return;
  // Giữ liên kết trợ năng để bỏ qua menu khi người đọc tắt JavaScript.
  assert.ok(!url.hash || url.hash === "#main", `${path} còn dùng liên kết nội bộ có dấu #: ${value}`);
  const relativePath = decodeURIComponent(url.pathname.slice(root.pathname.length));
  const target = url.pathname.endsWith("/") ? `${relativePath}index.html` : relativePath;
  if (relativePath.startsWith("en/")) {
    const route = routePath(relativePath.slice(3));
    if (localizedHref(route, true) !== route) outdated.set(url.pathname, path);
  }
  if (!url.pathname.startsWith(root.pathname) || !files.has(target)) {
    missing.set(url.pathname, path);
  }
}

const selfCanonical = new Set();
const updatedPages = new Map();
const titles = new Map();
const descriptions = new Map();
for (const path of [...pages, "404.html"]) {
  const markup = readFileSync(join(output, path), "utf8");
  const url = new URL(path, root);
  const base = path === "404.html" ? root : new URL(markup.match(/<base\b[^>]*\shref="([^"]+)"/)?.[1] ?? "./", url);
  for (const [, href] of markup.matchAll(/<(?!base\b)[\w-]+\b[^>]*?\s(?:href|src|data-src|action)="([^"]+)"/g)) {
    checkLink(path, base, href);
  }
  for (const [, sources] of markup.matchAll(/\s(?:data-)?srcset="([^"]+)"/g)) {
    for (const candidate of sources.split(",")) checkLink(path, base, candidate.trim().split(/\s+/)[0]);
  }
  for (const [, asset] of markup.matchAll(
    /\bdata-(?:catalog|details|search|codes|metadata|references|reading)="([^"]+)"/g,
  )) {
    checkLink(path, base, asset);
  }
  for (const [, link] of markup.matchAll(/<meta property="og:(?:url|image)" content="([^"]+)"/g)) {
    assert.ok(link.startsWith(siteUrl), `${path} có URL Open Graph không tuyệt đối: ${link}`);
    checkLink(path, base, link);
  }
  const canonical = markup.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  const ownUrl = siteUrl + path.replace(/index\.html$/, "");
  if (canonical === ownUrl) {
    selfCanonical.add(ownUrl);
    if (/<body data-view="trends?"/.test(markup)) {
      const dates = [...markup.matchAll(/<time datetime="(\d{4}-\d{2}-\d{2})"/g)].map(([, date]) => date);
      assert.ok(dates.length, `${path} thiếu ngày cập nhật.`);
      updatedPages.set(ownUrl, dates.sort().at(-1));
    }
    const title = markup.match(/<title>([^<]+)<\/title>/)?.[1];
    assert.ok(title && !titles.has(title), `${path} thiếu tiêu đề hoặc trùng với ${titles.get(title)}: ${title}`);
    titles.set(title, path);
    const description = markup.match(/<meta name="description" content="([^"]+)"/)?.[1];
    assert.ok(
      description && !descriptions.has(description),
      `${path} thiếu mô tả hoặc trùng với ${descriptions.get(description)}`,
    );
    descriptions.set(description, path);
  } else if (canonical?.includes("://")) {
    assert.ok(canonical.startsWith(siteUrl), `${path} có canonical ngoài site: ${canonical}`);
  }
  if (markup.includes('<body data-view="maps"')) {
    assert.ok(markup.includes('class="map-panel'), `${path} thiếu nội dung sơ đồ tĩnh`);
    assert.ok(canonical, path);
    const module = path.match(/\/(?:tien-quyet|prerequisites)\/([^/]+)\/(?:chuoi\/|chain\/)?index\.html$/)?.[1];
    if (module) {
      assert.ok(markup.includes(`data-module="${module}"`), path);
      assert.equal(canonical, ownUrl.replace(/\/(?:chuoi|chain)\/$/, "/"), path);
    }
  }
}

// Sitemap gồm đúng các trang tự trỏ canonical về chính mình.
const xml = readFileSync(join(output, "sitemap.xml"), "utf8");
const entries = xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>\s*(?:<lastmod>([^<]+)<\/lastmod>\s*)?<\/url>/g);
const sitemap = [];
for (const [, loc, lastmod] of entries) {
  const url = loc.replaceAll("&amp;", "&");
  assert.equal(lastmod, updatedPages.get(url), `sitemap.xml sai ngày cập nhật cho ${url}`);
  sitemap.push(url);
}
assert.equal(sitemap.length, xml.match(/<url>/g)?.length, "sitemap.xml có mục không hợp lệ.");
assert.ok(sitemap.length <= 50_000 && Buffer.byteLength(xml) <= 50 * 1024 * 1024, "Cần chia nhỏ sitemap.xml.");
assert.equal(new Set(sitemap).size, sitemap.length, "sitemap.xml có URL trùng.");
for (const loc of sitemap) assert.ok(selfCanonical.has(loc), `sitemap.xml có URL không phải canonical: ${loc}`);
assert.equal(sitemap.length, selfCanonical.size, "sitemap.xml thiếu trang có canonical.");
assert.ok(
  selfCanonical.has(siteUrl + "so-do/") && selfCanonical.has(siteUrl + "en/diagrams/"),
  "Sitemap thiếu trang sơ đồ.",
);
if (new URL(siteUrl).pathname === "/") {
  assert.ok(
    readFileSync(join(output, "robots.txt"), "utf8").includes(`Sitemap: ${siteUrl}sitemap.xml`),
    "robots.txt thiếu sitemap.",
  );
}

if (outdated.size) {
  for (const [target, page] of outdated) console.error(`${page} còn trỏ tới ${target}`);
  throw new Error(`${outdated.size} liên kết tiếng Anh dùng đường dẫn cũ.`);
}
if (missing.size) {
  for (const [target, page] of missing) console.error(`${page} trỏ tới ${target}`);
  throw new Error(`${missing.size} liên kết nội bộ không tồn tại.`);
}
const oldProject = legacyPath("#du-an/p39");
assert.equal(oldProject, "du-an/P39");
const pdfPath = "assets/docs/reading-v1-overview-and-research-directions-continual-learning.pdf";
const pdf = readFileSync(join(output, pdfPath));
assert.ok(pdf.toString("ascii", 0, 5) === "%PDF-" && pdf.subarray(-1024).includes("%%EOF"), pdfPath);
for (const english of [false, true]) {
  const prefix = english ? "en/" : "";
  const readPage = (path) => readFileSync(join(output, prefix, localizedHref(path, english), "index.html"), "utf8");
  const articlePath = "xu-the/continual-learning/";
  const article = readPage(articlePath);
  const readingPdf = `href="${english ? "../" : ""}${pdfPath}"`;
  const resourcesPage = readPage("tai-lieu/");
  assert.ok(resourcesPage.includes('id="resource-upload"'));
  assert.ok(resourcesPage.includes(english ? "Upload a resource" : "Tải tài liệu lên"));
  assert.ok(resourcesPage.includes(english ? "No file selected" : "Chưa chọn tệp"));
  assert.ok(resourcesPage.includes(english ? "Community" : "Cộng đồng"));
  assert.ok(resourcesPage.includes('id="resource-sort"'));
  assert.ok(resourcesPage.includes(english ? "Sort by date added" : "Sắp xếp theo ngày thêm"));
  assert.ok(resourcesPage.includes(english ? "Newest first" : "Mới nhất trước"));
  assert.ok(resourcesPage.includes(english ? "Oldest first" : "Cũ nhất trước"));
  assert.match(resourcesPage, english ? /<time datetime="[\d-]+">Added / : /<time datetime="[\d-]+">Thêm ngày /);
  assert.ok(article.includes(readingPdf), articlePath);
  for (const page of ["hoc-phan/ML14/", "du-an/P41/"]) {
    const body = readPage(page);
    assert.ok(body.includes(readingPdf), page);
    assert.ok(body.includes(`href="${localizedHref(articlePath, english)}"`), page);
    assert.ok(article.includes(`href="${localizedHref(page, english)}"`), articlePath);
  }
  assert.ok(article.includes(english ? "Which domains need replay?" : "Chọn miền cần phát lại"));
  assert.ok(article.includes(`download href="${english ? "../" : ""}assets/docs/p41-continual-learning.py"`));
  // Ngưỡng vừa bằng mức giảm thì chưa phát lại. Kiểm tra bằng dữ liệu thực tế trong trang.
  const scores = [...article.matchAll(/data-reference="(\d+)" data-current="(\d+)"/g)].map(([, reference, current]) => [
    Number(reference),
    Number(current),
  ]);
  assert.deepEqual(replayPlan(scores, 10), [90, 0, 90]);
  assert.deepEqual(replayPlan(scores, 15), [180, 0, 0]);
  assert.deepEqual(replayPlan(scores, 58), [0, 0, 0]);
  const libraryDir = english ? "assets/docs/engineering/" : "assets/docs/engineering-vi/";
  const library = JSON.parse(readFileSync(join(output, libraryDir + "library.json"), "utf8"));
  assert.equal(library.locale ?? "en", english ? "en" : "vi");
  for (const name of [
    "resources",
    ...library.projects.map((p) => "project-" + p.id),
    ...library.practice.map((p) => "practice-" + p.id),
  ]) {
    assert.ok(files.has(libraryDir + name + ".json"), name);
  }
  const course = readFileSync(join(output, prefix, "ai-engineering/index.html"), "utf8");
  assert.ok(course.includes(english ? 'hreflang="vi" aria-label="Tiếng Việt"' : 'hreflang="en" aria-label="English"'));
  const flags = [...course.matchAll(/src="([^"]*assets\/images\/flag-[a-z]+\.png)"/g)];
  assert.deepEqual(
    flags.map((match) => match[1]),
    [english ? "../assets/images/flag-vi.png" : "assets/images/flag-en.png"],
  );
  const kit = english ? "../assets/docs/ai-engineering-labs.en.zip" : "assets/docs/ai-engineering-labs.zip";
  assert.ok(course.includes(`download href="${kit}"`), kit);
  const total = Number(course.match(/id="ae-meter"[^>]+max="(\d+)"/)?.[1]);
  assert.ok(total > 0 && course.includes(english ? "20 phases" : "20 giai đoạn"));
  const lessonIds = [...course.matchAll(/id="name-(AE\d{4})"/g)].map(([, id]) => id);
  assert.equal(lessonIds.length, total);
  assert.ok(course.includes('id="ae-reader"') && course.includes(library.revision));
  assert.ok(course.includes('data-library="' + (english ? "../" : "") + libraryDir + '"'));
  for (const id of lessonIds) assert.ok(files.has(libraryDir + id + ".json"), id);
  assert.equal((course.match(/class="ae-quiz-link"/g) ?? []).length, 392);
  assert.equal(new Set(lessonIds).size, total);
  assert.ok(course.includes('id="name-AE1306"') && course.includes(english ? "Download Python" : "Tải mã Python"));
  assert.ok(course.includes('href="' + localizedHref("hoc-phan/AG02/", english) + '"'));
  assert.ok(course.includes('href="' + localizedHref("du-an/P31/", english) + '"'));
  const projectPage = readFileSync(join(output, prefix, localizedHref("du-an/", english), "index.html"), "utf8");
  assert.ok(projectPage.includes('id="catalog-ai-engineering"'));
  assert.ok(
    files.has(`${prefix}${localizedHref(oldProject, english)}/index.html`),
    "Thiếu trang đích của liên kết dự án cũ.",
  );
  for (const [route, heading, link] of [
    ["so-do/chang-nen-tang", "stages-title", "bang-hoc/?path=core"],
    ["chuyen-nganh/base", "guide-title", "bang-hoc/?track=base"],
  ]) {
    const page = `${prefix}${localizedHref(route, english)}/index.html`;
    const markup = readFileSync(join(output, page), "utf8");
    assert.ok(markup.includes(`id="${heading}"`), `${page} thiếu nội dung sinh lúc build.`);
    assert.ok(markup.includes(`href="${localizedHref(link, english)}"`), `${page} thiếu liên kết đến bảng học phần.`);
  }
}
for (const [oldPath, newPath, section] of [
  ["en/xu-the/harness/phan-1/", "en/trends/harness/part-1/", "trends/harness/part-1"],
  ["en/chuyen-nganh/base/kien-thuc/", "en/specializations/base/knowledge/", "base-knowledge"],
  [
    "en/chuyen-nganh/base/kien-thuc-2/",
    "en/specializations/base/knowledge/python-for-ai-systems/",
    "base-python-for-ai-systems",
  ],
  [
    "chuyen-nganh/base/kien-thuc-2/",
    "chuyen-nganh/base/kien-thuc/python-cho-he-thong-ai/",
    "base-python-cho-he-thong-ai",
  ],
]) {
  const alias = readFileSync(join(output, oldPath, "index.html"), "utf8");
  const target = alias.match(/<meta http-equiv="refresh" content="0; url=([^"]+)">/)?.[1];
  assert.ok(target, `${oldPath} thiếu chuyển hướng khi tắt JavaScript.`);
  assert.equal(new URL(target, new URL(oldPath, root)).href, new URL(newPath, root).href);
  const destination = readFileSync(join(output, newPath, "index.html"), "utf8");
  assert.ok(destination.includes(`id="${section}"`), `${newPath} thiếu mốc của bookmark.`);
}
console.log(`Đã kiểm tra liên kết nội bộ của ${pages.length + 1} trang HTML và ${sitemap.length} URL trong sitemap.`);
