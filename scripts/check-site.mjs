import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import { relative, join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { legacyPath, localizedHref, routePath } from "../dist/assets/scripts/routes.js";

const directory = process.argv[2] === "sites" ? "build" : "pages-build";
const output = fileURLToPath(new URL(`../${directory}/`, import.meta.url));
const root = new URL("https://roadmap.invalid/preview/");
const files = new Set(readdirSync(output, { recursive: true, withFileTypes: true })
  .filter((entry) => entry.isFile())
  .map((entry) => relative(output, join(entry.parentPath ?? entry.path, entry.name)).split(sep).join("/")));
const pages = [...files].filter((file) => file.endsWith("index.html"));
if (!pages.length) throw new Error(`Bản build không có trang HTML trong ${directory}/.`);
assert.ok(files.has("404.html"), "Bản build thiếu trang 404.");

const missing = new Map();
const outdated = new Map();
function checkLink(path, base, value) {
  const url = new URL(value.replaceAll("&amp;", "&"), base);
  if (url.origin !== root.origin) return;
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

for (const path of [...pages, "404.html"]) {
  const markup = readFileSync(join(output, path), "utf8");
  const url = new URL(path, root);
  const base = path === "404.html" ? root : new URL(markup.match(/<base href="([^"]+)" \/>/)?.[1] ?? "./", url);
  for (const [, href] of markup.matchAll(/<(?!base\b)[\w-]+\b[^>]*?\s(?:href|src|action)="([^"]+)"/g)) {
    checkLink(path, base, href);
  }
  for (const [, asset] of markup.matchAll(/\bdata-(?:catalog|details|search)="([^"]+)"/g)) {
    checkLink(path, base, asset);
  }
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
for (const english of [false, true]) {
  const prefix = english ? "en/" : "";
  assert.ok(files.has(`${prefix}${localizedHref(oldProject, english)}/index.html`), "Thiếu trang đích của liên kết dự án cũ.");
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
  ["en/chuyen-nganh/base/kien-thuc-2/", "en/specializations/base/knowledge/python-for-ai-systems/", "base-python-for-ai-systems"],
]) {
  const alias = readFileSync(join(output, oldPath, "index.html"), "utf8");
  const target = alias.match(/<meta http-equiv="refresh" content="0; url=([^"]+)">/)?.[1];
  assert.ok(target, `${oldPath} thiếu chuyển hướng khi tắt JavaScript.`);
  assert.equal(new URL(target, new URL(oldPath, root)).href, new URL(`${newPath}#${section}`, root).href);
  const destination = readFileSync(join(output, newPath, "index.html"), "utf8");
  assert.ok(destination.includes(`id="${section}"`), `${newPath} thiếu mốc của bookmark.`);
}
console.log(`Đã kiểm tra liên kết nội bộ của ${pages.length + 1} trang HTML.`);
