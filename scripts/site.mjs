import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { escapeHtml } from "../dist/assets/scripts/model.js";
import { siteUrlFor } from "./site-config.mjs";
import { combinedStyles, pathHref, readScriptGraph, source, sourceHtml, version } from "./site/assets.mjs";
import { englishRoutes, findAlias, languages, previewPath } from "./site/catalog.mjs";
import { prepareTemplate, renderAlias, renderNotFound, renderPage } from "./site/template.mjs";

function writeAlias(root, path, alias) {
  const directory = new URL(pathHref(path), root);
  const target = "../".repeat(path.split("/").length) + pathHref(alias.destination);
  mkdirSync(directory, { recursive: true });
  writeFileSync(new URL("index.html", directory), renderAlias(target, alias));
}

function build() {
  const sites = process.argv[3] === "sites";
  const directory = sites ? "build" : "pages-build";
  const output = new URL(`../${directory}/`, import.meta.url);
  const template = sourceHtml();
  const scripts = readdirSync(new URL("assets/scripts/", source))
    .filter((file) => file.endsWith(".js"))
    .sort()
    .map((file) => [file, readFileSync(new URL(`assets/scripts/${file}`, source))]);
  scripts.push(["ui-en.js", readFileSync(new URL("assets/content/ui-en.js", source))]);
  const runtime = `assets/runtime/${version(Buffer.concat(scripts.flatMap(([name, bytes]) => [Buffer.from(name), bytes])))}/`;
  const css = combinedStyles();
  const stylesheet = `assets/styles/site-${version(css)}.css`;

  rmSync(output, { recursive: true, force: true });
  for (const path of [runtime, "assets/content/", "assets/styles/"]) {
    mkdirSync(new URL(path, output), { recursive: true });
  }
  cpSync(new URL("assets/images/", source), new URL("assets/images/", output), { recursive: true });
  const docs = new URL("assets/docs/", source);
  if (existsSync(docs)) {
    cpSync(docs, new URL("assets/docs/", output), { recursive: true });
  }
  for (const [name, bytes] of scripts) writeFileSync(new URL(runtime + name, output), bytes);
  writeFileSync(new URL(stylesheet, output), css);
  writeFileSync(new URL(".nojekyll", output), "");
  const siteUrl = siteUrlFor(directory);
  const base = new URL(siteUrl).pathname;
  const scriptGraph = readScriptGraph();
  const sitemap = [];
  writeFileSync(new URL("404.html", output), renderNotFound(base, stylesheet));
  for (const language of languages) {
    const root = language.english ? new URL("en/", output) : output;
    for (const { path, script } of language.assets) writeFileSync(new URL(path, output), script);
    const prepared = prepareTemplate(template, language, runtime, stylesheet);
    for (const [path, page] of language.pages) {
      const pageDirectory = path ? new URL(`${path}/`, root) : root;
      mkdirSync(pageDirectory, { recursive: true });
      writeFileSync(new URL("index.html", pageDirectory), renderPage(prepared, path, page, language, { siteUrl, scriptGraph }));
      // Trang có canonical trỏ sang trang khác là bản trùng nội dung, không đưa vào sitemap.
      if (!page.route.canonical) sitemap.push(new URL(`${language.english ? "en/" : ""}${pathHref(path)}`, siteUrl).href);
    }
    if (language.english) {
      for (const path of englishRoutes.aliases.keys()) writeAlias(root, path, findAlias(path, true));
    }
  }
  writeAlias(output, previewPath, findAlias(previewPath, false));
  writeFileSync(new URL("sitemap.xml", output), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemap.map((url) => `  <url><loc>${escapeHtml(url)}</loc></url>`).join("\n")}
</urlset>
`);
  // Trình thu thập chỉ đọc robots.txt ở gốc tên miền. Bản nằm trong thư mục con (GitHub Pages của dự án)
  // cần khai báo sitemap trong Google Search Console.
  if (base === "/") {
    writeFileSync(new URL("robots.txt", output), `User-agent: *\nAllow: /\n\nSitemap: ${new URL("sitemap.xml", siteUrl).href}\n`);
  }
  console.log(`Đã tạo ${languages[0].pages.size + englishRoutes.pages.size} trang Việt–Anh, ${englishRoutes.aliases.size + 1} đường dẫn chuyển hướng và sitemap ${sitemap.length} URL cho ${siteUrl} trong ${directory}/.`);
}

if (process.argv[2] === "build") build();
else if (["dev", "serve"].includes(process.argv[2])) (await import("./site/serve.mjs")).serve();
else {
  console.error("Cách dùng: node scripts/site.mjs build | dev [cổng] | serve [cổng]");
  process.exitCode = 1;
}
