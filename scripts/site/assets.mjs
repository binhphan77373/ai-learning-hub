import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { posix, sep } from "node:path";
import { initSync, parse } from "es-module-lexer";
import { viewModules } from "../../src/scripts/core/routes.js";
import { browserScriptsDir, sourceDir } from "../paths.mjs";

const templatePath = new URL("index.html", sourceDir);
export const sourceHtml = () => readFileSync(templatePath, "utf8");
export const version = (content) => createHash("sha256").update(content).digest("hex").slice(0, 16);
export const pathHref = (path) => (path ? `${path}/` : "./");

// Thứ tự CSS cố định, độc lập với cách định dạng mẫu HTML.
const styles = [
  "fonts",
  "base",
  "layout",
  "components",
  "table",
  "library",
  "dialogs",
  "responsive",
  "guides",
  "code-catalogs",
  "diagrams",
  "route-plan",
  "ui",
  "trends",
  "engineering",
  "guide-research",
  "glass",
];

export function combinedStyles() {
  return styles.map((name) => readFileSync(new URL(`styles/${name}.css`, sourceDir), "utf8")).join("\n");
}

// Cùng một danh sách module cho máy chủ cục bộ và cả hai bản build. Đường dẫn khi chạy trùng với src/scripts/.
export function runtimeSources() {
  const names = readdirSync(browserScriptsDir, { recursive: true })
    .filter((name) => name.endsWith(".js"))
    .map((name) => name.split(sep).join("/"))
    .sort();
  return new Map(names.map((name) => [name, new URL(name, browserScriptsDir)]));
}

initSync();

// Import tĩnh giữa các script trình duyệt. Trình duyệt chỉ phát hiện import của một module sau khi tải xong
// module đó, nên cây import sâu ba tầng tốn ba lượt khứ hồi mạng nếu không được báo trước bằng modulepreload.
export function readScriptGraph(modules = runtimeSources()) {
  const graph = new Map();
  for (const [file, url] of modules) {
    const [imports] = parse(readFileSync(url, "utf8"), file);
    const dependencies = [];
    for (const { n: specifier, d } of imports) {
      // import.meta và URL của dữ liệu được xác định khi chạy.
      if (!specifier) continue;
      const target = posix.join(posix.dirname(file), specifier);
      if (!modules.has(target)) throw new Error(`Không tìm thấy module ${specifier} từ ${file}.`);
      // Kiểm tra cả import động, nhưng chỉ tải trước các phụ thuộc tĩnh.
      if (d === -1) dependencies.push(target);
    }
    graph.set(file, dependencies);
  }
  return graph;
}

// Module app.js nạp ngay trên mọi trang, cùng các module nó import động cho trang hiện tại.
export function modulePreloads(scriptGraph, { view, english, loadsView, loadsKnowledge }) {
  const entries = ["app.js"];
  if (view === "paths") entries.push("planning/paths.js");
  if (loadsView) {
    const helper = view === "engineering" ? "engineering/engineering-reader.js" : "ui/icons.js";
    entries.push(viewModules[view].file, "core/locale.js", helper);
  }
  if (loadsKnowledge) entries.push("guides/guide-controls.js", "core/locale.js");
  const files = new Set();
  const visit = (file) => {
    if (files.has(file)) return;
    if (!scriptGraph.has(file)) throw new Error(`Không tìm thấy src/scripts/${file} để tải trước.`);
    files.add(file);
    scriptGraph.get(file).forEach(visit);
  };
  entries.forEach(visit);
  files.delete("app.js");
  if (english && files.has("core/locale.js")) visit("core/ui-en.js");
  return [...files];
}
