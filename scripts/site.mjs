import { createHash } from "node:crypto";
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { fileURLToPath } from "node:url";

const source = new URL("../dist/", import.meta.url);
const index = new URL("index.html", source);
const contentFiles = {
  roadmap: "ROADMAP",
  guides: "AI_GUIDES",
  diagrams: "AI_MAPS",
  knowledge: "AI_KNOWLEDGE",
  "project-plans": "AI_PROJECT_PLANS",
  trends: "AI_TRENDS",
};
const contentPaths = Object.keys(contentFiles).map((name) => `assets/content/${name}.js`);
const englishCatalog = "assets/content/content-en.js";
// Import these browser data files so Node watch mode also tracks changes to routes and labels.
const window = globalThis.window = {};
for (const path of [...contentPaths, "assets/content/ui-en.js", "assets/scripts/locale.js"]) {
  await import(new URL(path, source).href);
}

const { modules, paths, projects, tracks } = window.ROADMAP;
const routes = new Set([
  "", "ke-hoach","so-do", "huong-hoc", "du-an", "tai-lieu", "bang-hoc", "xu-the",
  "so-do/tong-quan", "so-do/tien-quyet", "so-do/chang-nen-tang", "so-do/dong-thoi-gian", "so-do/quy-trinh",
  ...paths.map(({ id }) => `so-do/tong-quan/${id}`),
  ...modules.flatMap(({ id }) => [`so-do/tien-quyet/${id}`, `so-do/tien-quyet/${id}/chuoi`]),
  ...window.AI_MAPS.flows.map(({ id }) => `so-do/quy-trinh/${id}`),
  ...projects.map(({ id }) => `du-an/${id}`),
  ...Object.keys(window.AI_GUIDES.research).map((id) => `chuyen-nganh/${id}/nghien-cuu`),
  ...tracks.flatMap(({ id }) => {
    const page = `chuyen-nganh/${id}`;
    const topics = window.AI_KNOWLEDGE[id] ?? [];
    return [page, `${page}/kien-thuc`, ...topics.map((_, index) => `${page}/kien-thuc-${index + 1}`)];
  }),
  ...window.AI_TRENDS.flatMap(({ id, study }) => {
    const page = `xu-the/${id}`;
    const sections = [...study.map((_, index) => `phan-${index + 1}`), "thuc-hanh", "hoc-phan", "tai-lieu"];
    return [page, ...sections.map((section) => `${page}/${section}`)];
  }),
]);
for (const route of routes) {
  if (route && !/^[\w-]+(?:\/[\w-]+)*$/.test(route)) throw new Error(`Đường dẫn không hợp lệ: ${route}`);
}

const baseTag = '<base href="./" />';
const previewPath = "chuyen-nganh/audio/en";
const previewTarget = "en/chuyen-nganh/audio/";
const catalogMarker = "<!-- English catalog -->";

function prepareTemplate(template, english, contentBundle) {
  if (!template.includes(baseTag)) throw new Error(`dist/index.html thiếu ${baseTag}`);
  if (contentBundle) {
    template = template.replace(/(?:^    <script defer src="assets\/content\/[\w-]+\.js"><\/script>\n)+/m,
      `    <script defer src="${contentBundle}"></script>\n`);
  }
  if (!english) return template.replace(`    ${catalogMarker}\n`, "");
  const catalogs = ['<script defer src="assets/content/ui-en.js"></script>'];
  if (!contentBundle) catalogs.push(`<script defer src="${englishCatalog}"></script>`);
  return window.AI_LOCALE.translateMarkup(template, window.AI_UI_EN)
    .replace('<html lang="vi">', '<html lang="en">')
    .replace('lang="en" hreflang="en" aria-label="English">EN</a>',
      'lang="vi" hreflang="vi" aria-label="Tiếng Việt">VI</a>')
    .replaceAll('Roadmap<span class="brand-accent"> AI</span>',
      '<span class="brand-accent">AI</span> Roadmap')
    .replace(catalogMarker, catalogs.join("\n    "))
    .replace(/\b(src|href)="assets\//g, '$1="../assets/');
}

function versionAssets(template, output, versions) {
  return template.replace(/(\s(?:src|href)=")((?:\.\.\/)?(assets\/(?:[\w.-]+\/)*[\w.-]+))"/g,
    (_, attribute, url, path) => {
      let version = versions.get(path);
      if (!version) {
        version = createHash("sha256").update(readFileSync(new URL(path, output))).digest("hex").slice(0, 16);
        versions.set(path, version);
      }
      return `${attribute}${url}?v=${version}"`;
    },
  );
}

function pageHtml(template, route, english) {
  const base = route ? "../".repeat(route.split("/").length) : "./";
  const destination = `${english ? "../" : "en/"}${route ? `${route}/` : ""}`;
  return template.replace(baseTag, `<base href="${base}" />`)
    .replace('href="en/" id="language-switch"', `href="${destination}" id="language-switch"`);
}

if (process.argv[2] === "build") {
  const output = new URL("../pages-build/", import.meta.url);
  const sourceHtml = readFileSync(index, "utf8");
  const styleLinks = sourceHtml.match(/(?:^    <link rel="stylesheet" href="assets\/styles\/[\w-]+\.css" \/>\n)+/m)?.[0];
  if (!styleLinks) throw new Error("Không tìm thấy các stylesheet trong dist/index.html");
  const stylePaths = Array.from(styleLinks.matchAll(/href="([^"]+)"/g), ([, path]) => path);
  const bundledSources = new Set(
    [...contentPaths, ...stylePaths, englishCatalog].map((path) => fileURLToPath(new URL(path, source))),
  );
  rmSync(output, { recursive: true, force: true });
  cpSync(source, output, { recursive: true, filter: (path) => !bundledSources.has(path) });
  const styleBundle = "assets/styles/site.css";
  const template = sourceHtml.replace(styleLinks, `    <link rel="stylesheet" href="${styleBundle}" />\n`);
  const readSources = (paths) => paths.map((path) => readFileSync(new URL(path, source), "utf8")).join("\n");
  writeFileSync(new URL(styleBundle, output), readSources(stylePaths));
  writeFileSync(new URL("assets/content/site-vi.js", output), readSources(contentPaths));
  await import(new URL(englishCatalog, source).href);
  const { localize } = window.AI_LOCALE.create(window.AI_UI_EN, window.AI_CONTENT_EN);
  const englishData = Object.fromEntries(Object.values(contentFiles).map((key) => [key, localize(window[key])]));
  writeFileSync(new URL("assets/content/site-en.js", output), `Object.assign(window, ${JSON.stringify(englishData)});\n`);
  const versions = new Map();
  for (const english of [false, true]) {
    const root = english ? new URL("en/", output) : output;
    const contentBundle = `assets/content/site-${english ? "en" : "vi"}.js`;
    const localizedTemplate = versionAssets(prepareTemplate(template, english, contentBundle), output, versions);
    for (const route of routes) {
      const directory = route ? new URL(`${route}/`, root) : root;
      mkdirSync(directory, { recursive: true });
      writeFileSync(new URL("index.html", directory), pageHtml(localizedTemplate, route, english));
    }
  }
  const preview = new URL(`${previewPath}/`, output);
  const target = `../../../${previewTarget}`;
  mkdirSync(preview, { recursive: true });
  writeFileSync(new URL("index.html", preview),
    `<!doctype html><html lang="en"><meta charset="utf-8"><title>Speech &amp; Audio AI</title><meta http-equiv="refresh" content="0; url=${target}"><a href="${target}">Open the English guide</a></html>\n`);
  console.log(`Đã tạo ${routes.size * 2} địa chỉ Việt–Anh trong pages-build/.`);
} else if (process.argv[2] === "dev") {
  const port = Number(process.argv[3] ?? 5173);
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".webp": "image/webp",
  };
  let englishTemplate;
  const server = createServer(async (request, response) => {
    const url = new URL(request.url, `http://127.0.0.1:${port}`);
    const requestPath = url.pathname.slice(1).replace(/(?:^|\/)index\.html$|\/$/g, "");
    const english = requestPath === "en" || requestPath.startsWith("en/");
    const route = english ? requestPath.slice(3) : requestPath;
    response.setHeader("Cache-Control", "no-store");
    if (!english && route === previewPath) {
      response.writeHead(302, { Location: `/${previewTarget}${url.search}` }).end();
      return;
    }
    if (routes.has(route)) {
      if (!url.pathname.endsWith("/")) {
        const directory = requestPath ? `/${requestPath}/` : "/";
        response.writeHead(302, { Location: directory + url.search }).end();
        return;
      }
      response.setHeader("Content-Type", types[".html"]);
      const sourceHtml = await readFile(index, "utf8");
      if (english && englishTemplate?.source !== sourceHtml) {
        englishTemplate = { source: sourceHtml, html: prepareTemplate(sourceHtml, true) };
      }
      const template = english ? englishTemplate.html : prepareTemplate(sourceHtml, false);
      response.end(pageHtml(template, route, english));
      return;
    }
    if (/^\/assets\/(?:[\w.-]+\/)*[\w.-]+$/.test(url.pathname)) {
      try {
        const bytes = await readFile(new URL(url.pathname.slice(1), source));
        response.setHeader("Content-Type", types[extname(url.pathname)] ?? "application/octet-stream");
        response.end(bytes);
        return;
      } catch (error) {
        if (!["ENOENT", "EISDIR"].includes(error.code)) {
          response.writeHead(500).end();
          return;
        }
      }
    }
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
      .end(english ? "Page not found." : "Không tìm thấy trang.");
  });
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      console.error(`Cổng ${port} đang được sử dụng. Mở http://127.0.0.1:${port}/ hoặc chạy npm run dev -- ${port + 1}.`);
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  });
  server.listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
} else {
  console.error("Cách dùng: node scripts/site.mjs build | dev [cổng]");
  process.exit(1);
}
