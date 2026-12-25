import assert from "node:assert/strict";
import { once } from "node:events";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { projectRoot } from "../scripts/paths.mjs";
import { buildTarget, resourceApiUrl } from "../scripts/site/config.mjs";
import { modulePreloads, readScriptGraph, runtimeSources } from "../scripts/site/assets.mjs";
import { viewModules } from "../src/scripts/core/routes.js";
import { serve } from "../server/site.mjs";

test("Hai đích triển khai dùng đúng thư mục đầu ra riêng", () => {
  const hosting = JSON.parse(readFileSync(new URL(".openai/hosting.json", projectRoot), "utf8"));
  assert.equal(buildTarget().directory, "pages-build");
  assert.equal(buildTarget("sites").directory, hosting.static.directory);
  assert.notEqual(buildTarget().output.href, buildTarget("sites").output.href);
  assert.throws(() => buildTarget("src"), /không hợp lệ/);
});

test("Các trang tương tác khai báo đúng module và hàm khởi tạo", async () => {
  const sources = runtimeSources();
  for (const { file, init } of Object.values(viewModules)) {
    assert.ok(sources.has(file), file);
    const entry = await import(sources.get(file));
    assert.equal(typeof entry[init], "function", file);
  }
});

test("Tải trước phụ thuộc tĩnh qua thư mục con và giữ bộ xuất Excel đến khi cần", () => {
  const graph = readScriptGraph();
  const table = modulePreloads(graph, { view: "table", loadsView: true, english: true });
  assert.ok(table.includes("planning/table.js"));
  assert.ok(table.includes("planning/spreadsheet.js"));
  assert.ok(table.includes("core/routes.js"));
  assert.ok(table.includes("core/ui-en.js"));
  assert.ok(!table.includes("planning/xlsx.js"));
  assert.ok(!table.includes("maps/maps.js"));
  assert.equal(new Set(table).size, table.length);
  const sources = runtimeSources();
  sources.delete("planning/xlsx.js");
  assert.throws(() => readScriptGraph(sources), /xlsx\.js.*planning\/spreadsheet\.js/);
});

test("Bản tĩnh chỉ bật tải tài liệu khi có cấu hình API", () => {
  assert.equal(resourceApiUrl(""), "");
  assert.equal(resourceApiUrl("/api/resources/"), "/api/resources");
  assert.equal(resourceApiUrl("https://files.example/api/"), "https://files.example/api");
  assert.throws(() => resourceApiUrl("http://files.example/api"), /RESOURCE_API_URL/);
});

async function startServer(t, publicDirectory, { dev = true } = {}) {
  const uploadDirectory = mkdtempSync(join(tmpdir(), "roadmap-site-"));
  const server = serve({ dev, port: 0, uploadDirectory, publicDirectory });
  t.after(async () => {
    const closed = once(server, "close");
    server.close();
    await closed;
    rmSync(uploadDirectory, { recursive: true, force: true });
  });
  await once(server, "listening");
  return `http://127.0.0.1:${server.address().port}/`;
}

test("robots.txt trỏ đến sitemap gồm các trang chính tắc của cả hai ngôn ngữ", async (t) => {
  const base = await startServer(t);
  const robots = await fetch(base + "robots.txt");
  assert.equal(robots.status, 200);
  assert.match(robots.headers.get("content-type"), /^text\/plain/);
  const sitemap = (await robots.text()).match(/^Sitemap: (.+)$/m)?.[1];
  assert.equal(sitemap, base + "sitemap.xml");
  const response = await fetch(sitemap);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /^application\/xml; charset=utf-8/);
  const xml = await response.text();
  assert.ok(xml.includes('<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'));
  for (const path of ["", "en/", "xu-the/continual-learning/", "en/trends/continual-learning/"]) {
    assert.ok(xml.includes(`<loc>${base}${path}</loc>`), path);
  }
  for (const path of ["404.html", "en/xu-the/", "xu-the/continual-learning/phan-1/", "api/resources"]) {
    assert.ok(!xml.includes(`<loc>${base}${path}</loc>`), path);
  }
});

test("Máy chủ đọc tên thư mục và học liệu có dấu, khoảng trắng và ký tự đặc biệt", async (t) => {
  const directory = mkdtempSync(join(tmpdir(), "roadmap-public-"));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  const folder = "Học liệu";
  const file = "Tài liệu thử #1 (100%20).txt";
  mkdirSync(join(directory, folder));
  writeFileSync(join(directory, folder, file), "Tiếng Việt");
  writeFileSync(join(directory, ".hidden"), "hidden");
  const base = await startServer(t, directory);
  const response = await fetch(base + [folder, file].map(encodeURIComponent).join("/"));
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type"), /text\/plain; charset=utf-8/);
  assert.equal(await response.text(), "Tiếng Việt");
  for (const path of [".hidden", "%2Ehidden", "%ZZ", encodeURIComponent(folder + "/" + file)]) {
    const missing = await fetch(base + path);
    assert.equal(missing.status, 404, path);
    await missing.body.cancel();
  }
});

test("Máy chủ phục vụ học liệu, ảnh và module theo URL của website", async (t) => {
  const base = await startServer(t);
  const get = async (path) => {
    const response = await fetch(base + path);
    assert.equal(response.status, 200, path);
    return response;
  };
  const html = await (await get("en/resources/")).text();
  assert.match(html, /data-api="\/api\/resources"/);
  const preload = '<link rel="preload" as="fetch" href="/api/resources" crossorigin';
  assert.ok(html.includes(preload));
  assert.ok(!(await (await get("en/")).text()).includes(preload));
  assert.deepEqual(await (await get("api/resources")).json(), []);
  for (const path of ["assets/images/flag-vi.svg", "assets/docs/engineering-vi/AE0526.json"]) {
    const bytes = Buffer.from(await (await get(path)).arrayBuffer());
    assert.deepEqual(bytes, readFileSync(new URL("public/" + path, projectRoot)));
  }
  for (const path of [
    "assets/runtime/dev/app.js",
    "assets/runtime/dev/core/ui-en.js",
    "assets/runtime/dev/library/resources.js",
    "assets/styles/site-dev.css",
  ]) {
    assert.ok((await (await get(path)).text()).length > 0, path);
  }
  for (const path of ["src/index.html", "server/site.mjs", "assets/content/roadmap.js"]) {
    const response = await fetch(base + path);
    assert.equal(response.status, 404, path);
    await response.body.cancel();
  }
});

test("Bản HTML ngoại tuyến chứa đúng SVG của từng bài Diagram Design", async (t) => {
  const base = await startServer(t);
  for (const language of ["vi", "en"]) {
    for (const code of ["dd001", "dd002", "dd003"]) {
      const path = `${base}assets/docs/${code}-${language}`;
      const svg = await fetch(path + ".svg");
      const html = await fetch(path + ".html");
      assert.match(svg.headers.get("content-type"), /^image\/svg\+xml/);
      assert.match(html.headers.get("content-type"), /^text\/html/);
      const text = await html.text();
      assert.ok(text.includes(`<html lang="${language}">`));
      assert.ok(text.includes(`aria-labelledby="${code}-${language}-title ${code}-${language}-desc"`));
      assert.ok(text.includes(await svg.text()));
      assert.doesNotMatch(text, /<script|<link|\bsrc=/i);
    }
    const mermaid = await fetch(`${base}assets/docs/dd003-${language}.mmd`);
    assert.match(mermaid.headers.get("content-type"), /^text\/plain/);
    assert.match(await mermaid.text(), /^flowchart TD/);
  }
});

test("Bản serve nén văn bản, trả 304 theo ETag, còn bản dev luôn tải mới", async (t) => {
  const base = await startServer(t, undefined, { dev: false });
  for (const path of [
    "",
    "chuyen-nganh/base/",
    "sitemap.xml",
    "assets/styles/site-dev.css",
    "assets/runtime/dev/app.js",
  ]) {
    const response = await fetch(base + path, { headers: { "Accept-Encoding": "gzip" } });
    assert.equal(response.status, 200, path);
    assert.equal(response.headers.get("content-encoding"), "gzip", path);
    assert.equal(response.headers.get("cache-control"), "no-cache", path);
    const tag = response.headers.get("etag");
    assert.match(tag, /^W\/"[\w-]+"$/, path);
    assert.ok((await response.text()).length > 1024, path);
    const again = await fetch(base + path, { headers: { "If-None-Match": tag } });
    assert.equal(again.status, 304, path);
    await again.body?.cancel();
  }
  const legacy = await fetch(base + "chuyen-nganh/base/kien-thuc-2/");
  assert.equal(legacy.status, 200);
  assert.match(
    await legacy.text(),
    /<html lang="vi">[^]*url=\/chuyen-nganh\/base\/kien-thuc\/python-cho-he-thong-ai\/"/,
  );
  const dev = await startServer(t);
  const response = await fetch(dev + "assets/styles/site-dev.css");
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("etag"), null);
  await response.body.cancel();
});
