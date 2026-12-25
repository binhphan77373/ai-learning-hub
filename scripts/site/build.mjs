import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { basename } from "node:path";
import { isPublicName, publicDir } from "../paths.mjs";
import { buildTarget, resourceApiUrl } from "./config.mjs";
import { combinedStyles, pathHref, readScriptGraph, runtimeSources, sourceHtml, version } from "./assets.mjs";
import { englishRoutes, findAlias, languages, previewPath, vietnameseAliases } from "./catalog.mjs";
import { minifyScript, minifyStyles } from "./minify.mjs";
import { renderRobots, renderSitemap } from "./sitemap.mjs";
import { prepareTemplate, renderAlias, renderNotFound, renderPage } from "./template.mjs";

function writeAlias(root, path, alias) {
  const directory = new URL(pathHref(path), root);
  const target = "../".repeat(path.split("/").length) + pathHref(alias.destination);
  mkdirSync(directory, { recursive: true });
  writeFileSync(new URL("index.html", directory), renderAlias(target, alias));
}

export function build(target) {
  const { directory, output, siteUrl } = buildTarget(target);
  const resourceApi = resourceApiUrl();
  const template = sourceHtml();
  const modules = runtimeSources();
  const scriptGraph = readScriptGraph(modules);
  const scripts = [...modules].map(([file, url]) => [file, Buffer.from(minifyScript(readFileSync(url, "utf8"), file))]);
  const runtime = `assets/runtime/${version(Buffer.concat(scripts.flatMap(([name, bytes]) => [Buffer.from(name), bytes])))}/`;
  const css = minifyStyles(combinedStyles());
  const stylesheet = `assets/styles/site-${version(css)}.css`;

  rmSync(output, { recursive: true, force: true });
  cpSync(publicDir, output, {
    recursive: true,
    filter: (path) => isPublicName(basename(path)),
  });
  for (const path of [runtime, "assets/content/", "assets/styles/"]) {
    mkdirSync(new URL(path, output), { recursive: true });
  }
  for (const [name, bytes] of scripts) {
    const file = new URL(runtime + name, output);
    mkdirSync(new URL("./", file), { recursive: true });
    writeFileSync(file, bytes);
  }
  writeFileSync(new URL(stylesheet, output), css);
  writeFileSync(new URL(".nojekyll", output), "");
  const base = new URL(siteUrl).pathname;
  writeFileSync(new URL("404.html", output), renderNotFound(base, stylesheet));
  for (const language of languages) {
    const root = language.english ? new URL("en/", output) : output;
    for (const [path, content] of language.files) writeFileSync(new URL(path, output), content);
    const prepared = prepareTemplate(template, language, runtime, stylesheet, { minifyScript });
    for (const [path, page] of language.pages) {
      const pageDirectory = path ? new URL(`${path}/`, root) : root;
      mkdirSync(pageDirectory, { recursive: true });
      writeFileSync(
        new URL("index.html", pageDirectory),
        renderPage(prepared, path, page, language, { siteUrl, scriptGraph, resourceApi }),
      );
    }
    for (const path of (language.english ? englishRoutes.aliases : vietnameseAliases).keys()) {
      writeAlias(root, path, findAlias(path, language.english));
    }
  }
  writeAlias(output, previewPath, findAlias(previewPath, false));
  const sitemap = renderSitemap(siteUrl);
  writeFileSync(new URL("sitemap.xml", output), sitemap.xml);
  // Trình thu thập chỉ đọc robots.txt ở gốc tên miền. Bản nằm trong thư mục con (GitHub Pages của dự án)
  // cần khai báo sitemap trong Google Search Console.
  if (base === "/") {
    writeFileSync(new URL("robots.txt", output), renderRobots(siteUrl));
  }
  console.log(
    `Đã tạo ${languages[0].pages.size + englishRoutes.pages.size} trang Việt–Anh, ${englishRoutes.aliases.size + vietnameseAliases.size + 1} đường dẫn chuyển hướng và sitemap ${sitemap.count} URL cho ${siteUrl} trong ${directory}/.`,
  );
}
