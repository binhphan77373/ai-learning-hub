import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";
import { runInNewContext } from "node:vm";

const source = new URL("../dist/", import.meta.url);
const index = new URL("index.html", source);
const window = {};
for (const name of ["roadmap", "guides", "diagrams", "knowledge", "trends"]) {
  const file = new URL(`assets/content/${name}.js`, source);
  runInNewContext(readFileSync(file, "utf8"), { window }, { filename: file.pathname });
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
function pageHtml(template, route) {
  // Không có thẻ base thì mọi trang con sẽ tải sai tài nguyên, nên dừng hẳn thay vì build ra trang hỏng.
  if (!template.includes(baseTag)) throw new Error(`dist/index.html thiếu ${baseTag}`);
  const base = route ? "../".repeat(route.split("/").length) : "./";
  return template.replace(baseTag, `<base href="${base}" />`);
}

if (process.argv[2] === "build") {
  const output = new URL("../pages-build/", import.meta.url);
  rmSync(output, { recursive: true, force: true });
  cpSync(source, output, { recursive: true });
  const template = readFileSync(index, "utf8");
  for (const route of routes) {
    if (!route) continue;
    const directory = new URL(`${route}/`, output);
    mkdirSync(directory, { recursive: true });
    writeFileSync(new URL("index.html", directory), pageHtml(template, route));
  }
  console.log(`Đã tạo ${routes.size} địa chỉ trong pages-build/.`);
} else if (process.argv[2] === "dev") {
  const port = Number(process.argv[3] ?? 5173);
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".png": "image/png",
  };
  createServer(async (request, response) => {
    const url = new URL(request.url, `http://127.0.0.1:${port}`);
    const route = url.pathname.slice(1).replace(/(?:^|\/)index\.html$|\/$/g, "");
    response.setHeader("Cache-Control", "no-store");
    if (routes.has(route)) {
      if (!url.pathname.endsWith("/")) {
        const directory = route ? `/${route}/` : "/";
        response.writeHead(302, { Location: directory + url.search }).end();
        return;
      }
      response.setHeader("Content-Type", types[".html"]);
      response.end(pageHtml(await readFile(index, "utf8"), route));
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
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Không tìm thấy trang.");
  }).listen(port, "127.0.0.1", () => console.log(`http://127.0.0.1:${port}/`));
} else {
  console.error("Cách dùng: node scripts/site.mjs build | dev [cổng]");
  process.exit(1);
}
