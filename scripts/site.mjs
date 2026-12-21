import { createHash } from "node:crypto";
import { cpSync, existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { readFile } from "node:fs/promises";
import { createServer } from "node:http";
import { extname } from "node:path";

import { createArticleViews } from "../dist/assets/scripts/article-views.js";
import { renderMapStages } from "../dist/assets/scripts/map-views.js";
import { createCatalogModel, createModel, escapeHtml } from "../dist/assets/scripts/model.js";
import { renderPaths } from "../dist/assets/scripts/paths.js";
import { codeMatches, compactCatalogs, renderCodeCatalogs } from "../dist/assets/scripts/code-catalogs.js";
import { renderProjectList } from "../dist/assets/scripts/projects.js";
import { renderResourceCards, resourceCountText, resourcePageSize } from "../dist/assets/scripts/resources.js";
import {
  createEnglishRoutes, createRoutes, interactiveViews, localizedHref, localizedSection, routePath, topicPath,
} from "../dist/assets/scripts/routes.js";
import { engineeringCourse, renderEngineering } from "./engineering.mjs";
import { siteUrlFor } from "./site-config.mjs";

const source = new URL("../dist/", import.meta.url);
const scriptsDirectory = new URL("assets/scripts/", source);
const templatePath = new URL("index.html", source);
const resourceApi = process.argv[2] === "build"
  ? process.env.RESOURCE_API_URL?.trim().replace(/\/+$/, "") || ""
  : "/api/resources";
if (resourceApi && resourceApi !== "/api/resources") {
  const url = new URL(resourceApi);
  const local = url.protocol === "http:" && ["localhost", "127.0.0.1"].includes(url.hostname);
  if ((!local && url.protocol !== "https:") || url.username || url.password || url.search || url.hash) {
    throw new Error("RESOURCE_API_URL cần là URL HTTPS của API, không chứa thông tin đăng nhập, truy vấn hoặc đoạn neo.");
  }
}
const contentFiles = {
  roadmap: ["roadmap", "ROADMAP"],
  guides: ["guides", "AI_GUIDES"],
  mapData: ["diagrams", "AI_MAPS"],
  knowledge: ["knowledge", "AI_KNOWLEDGE"],
  projectPlans: ["project-plans", "AI_PROJECT_PLANS"],
  reading: ["reading", "AI_READING"],
  trends: ["trends", "AI_TRENDS"],
  engineering: ["engineering-phases", "AI_ENGINEERING_PHASES"],
};
// Mỗi kho dự án có mã nguồn là một tệp code-*.js tự đăng ký vào window.AI_CODE_CATALOGS.
const codeFiles = readdirSync(new URL("assets/content/", source))
  .filter((file) => /^code-[\w-]+\.js$/.test(file)).map((file) => file.slice(0, -3));
const window = globalThis.window = {};
await import(new URL("assets/content/engineering-data.js", source));
await Promise.all([
  ...[...Object.values(contentFiles).map(([file]) => file), ...codeFiles, "ui-en", "content-en"]
    .map((file) => import(new URL(`assets/content/${file}.js`, source))),
  ...["locale", "icons"].map((file) => import(new URL(`assets/scripts/${file}.js`, source))),
]);
const data = {
  ...Object.fromEntries(Object.entries(contentFiles).map(([key, [, global]]) => [key, window[global]])),
  codeCatalogs: window.AI_CODE_CATALOGS.toSorted((left, right) => left.order - right.order),
};
const routes = createRoutes(data);
const englishRoutes = createEnglishRoutes(routes);
const vietnamesePages = new Map([...routes].map(([path, route]) => [path, { path, route }]));
const previewPath = "chuyen-nganh/audio/en";
const previewTarget = `en/${englishRoutes.paths.get("chuyen-nganh/audio")}`;
const sourceHtml = () => readFileSync(templatePath, "utf8");
const styleTags = /(?:^    <link rel="stylesheet" href="assets\/styles\/[\w-]+\.css" \/>\n)+/m;
const styleSources = (template) => {
  const tags = template.match(styleTags)?.[0];
  if (!tags) throw new Error("Không tìm thấy stylesheet trong dist/index.html.");
  return [...tags.matchAll(/href="([^"]+)"/g)].map(([, src]) => src);
};
const version = (content) => createHash("sha256").update(content).digest("hex").slice(0, 16);
const pathHref = (path) => path ? `${path}/` : "./";
const earlyNavigation = `<script>
      // CSS giữ chỗ cho các điều khiển chờ JavaScript để bố cục không bị đẩy khi chúng hiện ra.
      document.documentElement.classList.add("js");
      const skipBeforeMain = (event) => {
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
            !event.target.closest(".skip-link") || document.getElementById("main")) return;
        event.preventDefault();
        const currentUrl = location.href;
        const focused = document.activeElement;
        const observer = new MutationObserver(() => {
          const main = document.getElementById("main");
          if (!main) return;
          observer.disconnect();
          if (location.href !== currentUrl || document.activeElement !== focused) return;
          const destination = new URL(currentUrl);
          destination.hash = "main";
          if (destination.href !== currentUrl) history.pushState(history.state, "", destination);
          main.focus({ preventScroll: true });
          main.scrollIntoView({ block: "start", behavior: "instant" });
        });
        observer.observe(document.body, { childList: true });
      };
      document.addEventListener("click", skipBeforeMain);
      document.addEventListener("DOMContentLoaded", () => {
        document.removeEventListener("click", skipBeforeMain);
      }, { once: true });

      if (location.search) {
        const pendingLinks = new Set([".skip-link", "#language-switch"]);
        const observer = new MutationObserver(() => {
          for (const selector of pendingLinks) {
            const link = document.querySelector(selector);
            if (!link) continue;
            const url = new URL(link.href);
            url.search = location.search;
            link.href = url.href;
            pendingLinks.delete(selector);
          }
          if (!pendingLinks.size) observer.disconnect();
        });
        observer.observe(document.documentElement, { childList: true, subtree: true });
      }
    </script>`;

const staticImport = /^import\s+(?:[\w*{}\s,]+?\s+from\s+)?["']\.\/([\w-]+\.js)["']/gm;

// Import tĩnh giữa các script trình duyệt. Trình duyệt chỉ phát hiện import của một module sau khi tải xong
// module đó, nên cây import sâu ba tầng tốn ba lượt khứ hồi mạng nếu không được báo trước bằng modulepreload.
function readScriptGraph() {
  return new Map(readdirSync(scriptsDirectory).filter((file) => file.endsWith(".js")).map((file) => [
    file,
    [...readFileSync(new URL(file, scriptsDirectory), "utf8").matchAll(staticImport)].map(([, dependency]) => dependency),
  ]));
}

// Module app.js nạp ngay trên mọi trang, cùng các module nó import động cho trang hiện tại.
function modulePreloads(scriptGraph, { view, english, loadsView, loadsKnowledge }) {
  const entries = ["app.js"];
  // Trang tương tác nạp `${view}.js` (xem `loaders` trong app.js), bản dịch giao diện và biểu tượng.
  if (loadsView) entries.push(`${view}.js`, "locale.js");
  if (loadsView && view !== "engineering") entries.push("icons.js");
  if (loadsKnowledge) entries.push("guide-controls.js", "locale.js");
  const files = new Set();
  const visit = (file) => {
    if (files.has(file)) return;
    if (!scriptGraph.has(file)) throw new Error(`Không tìm thấy dist/assets/scripts/${file} để tải trước.`);
    files.add(file);
    scriptGraph.get(file).forEach(visit);
  };
  entries.forEach(visit);
  files.delete("app.js");
  if (english && files.has("locale.js")) files.add("ui-en.js");
  return [...files];
}

function findAlias(path, english) {
  const destination = english ? englishRoutes.aliases.get(path) : path === previewPath ? previewTarget : undefined;
  if (!destination) return undefined;
  const route = english ? routes.get(path) : undefined;
  const section = route?.section;
  const legacyFragments = section ? [`#${section}`] : [];
  if (route?.topic?.legacy) legacyFragments.push(`#${route.id}-kien-thuc-${route.topic.legacy}`);
  return {
    destination,
    legacyFragments,
    fragment: section ? `#${localizedSection(route, true)}` : "",
  };
}

function splitCatalog({ roadmap, guides, mapData, projectPlans, reading, engineering }) {
  const { tracks, modules, resources, projects, paths } = roadmap;
  const moduleDetails = {};
  const projectDetails = {};
  const searchableModules = modules.map(({ prereq, result, ...module }) => {
    moduleDetails[module.id] = { prereq, result };
    return module;
  });
  const searchableProjects = projects.map(({ prereq, evals, refs, ...project }) => {
    projectDetails[project.id] = { prereq, evals, refs };
    return project;
  });
  return {
    catalog: {
      roadmap: { tracks, resources, modules: searchableModules, projects: searchableProjects },
      projectPlans,
    },
    details: {
      paths, mapData, reading, moduleDetails, projectDetails,
      engineering: engineering.map(({ id, modules, project }) => ({ id, modules, project })),
      guides: {
        guides: guides.guides.map(({ id, outcome, project, steps }) => ({
          id, outcome, project, steps: steps.map(({ reading }) => ({ reading })),
        })),
      },
    },
  };
}

function buildSearch({ knowledge, trends }, english, course) {
  return {
    lessons: course.flatMap((phase) => phase.lessons.map(({ id, name, alias }) => [id, name, alias, phase.name])),
    topics: Object.entries(knowledge).flatMap(([track, topics]) => topics.map((topic) => ({
      id: `${track}-${topic.id}`, name: topic.title, track, items: topic.items,
      href: localizedHref(`chuyen-nganh/${track}/${topicPath(topic, english)}/`, english),
    }))),
    trends: trends.map(({ id, track, name, summary, study }) => ({ id, track, name, summary, study })),
  };
}

function prepareLanguage(english) {
  const messages = english ? window.AI_UI_EN : undefined;
  const { text: t, html, localize } = window.AI_LOCALE.create(messages, english ? window.AI_CONTENT_EN : undefined);
  const catalog = localize(data);
  const model = createModel(catalog, createCatalogModel(catalog, { t, html, icons: window.AI_ICONS, english }));
  const languageCode = english ? "en" : "vi";
  const course = engineeringCourse(window.AI_ENGINEERING_SOURCE, catalog.engineering, english);
  const codes = compactCatalogs(catalog.codeCatalogs, { t });
  // Dùng chung tiêu đề với thư viện. Giữ tên gốc để tìm dự án ở cả hai ngôn ngữ.
  if (!english) {
    const library = JSON.parse(readFileSync(new URL("assets/docs/engineering-vi/library.json", source), "utf8"));
    const titles = new Map(library.projects.map(p => [p.id, p.title]));
    for (const item of codes.find(catalog => catalog.id === "ai-engineering").items) {
      if (!titles.has(item.work)) throw new Error("Thiếu tên dự án tiếng Việt cho " + item.work);
      item.originalTitle = item.name;
      item.name = titles.get(item.work);
    }
  }
  const assets = Object.entries({ ...splitCatalog(catalog), search: buildSearch(catalog, english, course), codes }).map(([name, data]) => {
    const script = `export default ${JSON.stringify(data)};\n`;
    return { name, path: `assets/content/${name}-${languageCode}-${version(script)}.js`, script };
  });
  const assetAttributes = assets.map(({ name, path }) => ` data-${name}="${english ? "../" : ""}${path}"`).join("");
  return {
    english, messages, model, assets, assetAttributes, articles: createArticleViews(model),
    codeCatalogs: codes, course,
    pages: english ? englishRoutes.pages : vietnamesePages,
  };
}

const languages = [prepareLanguage(false), prepareLanguage(true)];

function prepareTemplate(template, language, scriptsPath, stylesheet) {
  const { english, messages, model } = language;
  template = template
    .replace(styleTags, `    <link rel="stylesheet" href="${stylesheet}" />\n`)
    .replace("assets/scripts/app.js", `${scriptsPath}app.js`);
  if (english) {
    template = window.AI_LOCALE.translateMarkup(template, { ...messages, "Dự án": "Projects" })
      .replace('<html lang="vi">', '<html lang="en">')
      .replace('<span aria-current="true" lang="vi">VI</span>', '<span aria-current="true" lang="en">EN</span>')
      .replace('lang="en" hreflang="en" aria-label="English">EN</a>',
        'lang="vi" hreflang="vi" aria-label="Tiếng Việt">VI</a>')
      .replaceAll('Roadmap<span class="brand-accent"> AI</span>',
        '<span class="brand-accent">AI</span> Roadmap')
      .replace(/\bhref="([^"]+)"/g, (_, link) => `href="${model.href(link)}"`)
      .replace(/\b(src|href)="assets\//g, '$1="../assets/');
  }
  return template.replace(/<span data-icon="([\w-]+)"><\/span>/g, (_, icon) => model.icon(icon));
}

const pageNames = {
  planner: "Lộ trình của bạn",
  maps: "Sơ đồ lộ trình AI",
  table: "Bảng học phần",
  paths: "Hướng học theo vai trò",
  engineering: "AI Engineering from Scratch",
  projects: "Dự án thực hành",
  trends: "Xu thế AI",
  resources: "Tài liệu học AI",
};
const navParents = {
  guide: "roadmap", planner: "roadmap", foundation: "roadmap", project: "projects", trend: "trends", module: "table",
};

function pageContent(language, path, route) {
  const { model, articles } = language;
  const { t, html, guideById, trackById, projectById, trendById, moduleById, stages, projects } = model;
  const { view, id, section } = route;
  const topic = route.topic && model.knowledge[id].find((entry) => entry.id === route.topic.id);
  const slots = { "early-navigation": earlyNavigation };
  let title = t(pageNames[view] || "Lộ trình AI");
  let description = "";

  if (view === "roadmap") {
    slots["route-overview"] = articles.renderRouteOverview();
    slots["guide-index"] = articles.renderGuideIndex();
  } else if (view === "foundation") {
    if (id) {
      const stage = stages.find((item) => item.id === id);
      title = stage.title;
      description = stage.result;
      slots.foundation = articles.renderFoundation(id);
    } else {
      title = t("Bắt đầu học");
      description = t("Đi qua các chặng nền tảng theo thứ tự để chuẩn bị cho hướng học chuyên sâu.");
      slots.foundation = articles.renderFoundationOverview();
    }
  } else if (view === "guide") {
    const guide = guideById.get(id);
    title = topic ? topic.title : guide.title;
    description = topic ? topic.items.slice(0, 2).join(". ") : trackById.get(id).description;
    slots.guide = topic ? articles.renderTopic(id, topic) : articles.renderGuide(id);
    if (section === `${id}-nghien-cuu`) title = t`Nghiên cứu chuyên sâu: ${trackById.get(id).name}`;
    if (section === `${id}-kien-thuc`) title = t`Bản đồ kiến thức: ${trackById.get(id).name}`;
  } else if (view === "project") {
    const project = projectById.get(id);
    title = project.name;
    description = project.deliver;
    slots.project = articles.renderProjectPage(id);
  } else if (view === "trend") {
    const trend = trendById.get(id);
    title = trend.name;
    description = trend.summary;
    slots.trend = articles.renderTrendPage(id, section);
  } else if (view === "module") {
    const module = moduleById.get(id);
    title = module.name;
    description = module.skills;
    slots.module = articles.renderModulePage(id);
  } else if (view === "paths") {
    slots.paths = renderPaths(model);
  } else if (view === "maps") {
    const showsStages = path === "so-do/chang-nen-tang" || path === "so-do/dong-thoi-gian";
    slots["map-content"] = showsStages ? renderMapStages(model) : "";
  } else if (view === "engineering") {
    description = t("Tự viết mã, chạy thử và đánh giá các hệ thống AI, từ mô hình học máy đến ứng dụng LLM và AI agent.");
    slots.engineering = renderEngineering(model, language.course, window.AI_ENGINEERING_SOURCE);
  } else if (view === "projects") {
    const { codeCatalogs } = language;
    const codeTotal = codeCatalogs.reduce((total, { items }) => total + items.length, 0);
    const codeTracks = [...new Set(codeCatalogs.flatMap(({ groups }) => groups.flatMap(({ tracks }) => tracks)))];
    slots["project-count"] = t`${projects.length + codeTotal} dự án`;
    slots.projects = renderProjectList(model, projects);
    const codeLinks = codeCatalogs.map(({ id, short, items }) =>
      `<a href="${model.href(`du-an/#catalog-${id}`)}">${escapeHtml(short)}</a> (${items.length})`).join(", ");
    slots["code-link"] = html`Kèm ${codeTotal} dự án có mã nguồn từ các kho: ${codeLinks}`;
    slots["code-catalogs"] = `<div id="code-catalogs" class="code-catalogs" data-total="${codeTotal}" data-tracks="${codeTracks.join(" ")}">${
      renderCodeCatalogs(model, codeMatches(codeCatalogs))}</div>`;
  } else if (view === "trends") {
    const { feature, cards } = articles.renderTrends();
    slots["trends-feature"] = feature;
    slots["trend-cards"] = cards;
  } else if (view === "resources") {
    const { resources } = model;
    slots["resource-api"] = escapeHtml(resourceApi);
    slots["resource-count"] = resourceCountText(t, resources.length);
    slots.resources = renderResourceCards(model, resources.slice(0, resourcePageSize));
  }

  slots.loading = slots["map-content"] ? "" : html`
    <p data-view-loading role="status" hidden>Đang tải dữ liệu…</p>
    <noscript><p>Bật JavaScript để dùng công cụ trên trang này.</p></noscript>`;
  return { title, description, slots };
}

// Thẻ xem trước khi chia sẻ liên kết. Mạng xã hội chỉ nhận URL tuyệt đối.
function socialTags({ t, english, title, description, url, siteUrl }) {
  const image = new URL(`assets/images/social-${english ? "en" : "vi"}.png`, siteUrl).href;
  return [
    ["og:type", "website"],
    ["og:site_name", t("Lộ trình AI")],
    ["og:locale", english ? "en_US" : "vi_VN"],
    ["og:locale:alternate", english ? "vi_VN" : "en_US"],
    ["og:title", title],
    ["og:url", url],
    ["og:image", image],
    ["og:image:width", "1200"],
    ["og:image:height", "630"],
    ["og:image:alt", t("Cú La Bàn bên cạnh tiêu đề Lộ trình tự học AI")],
  ].map(([property, content]) => `<meta property="${property}" content="${escapeHtml(content)}" />`)
    .concat(`<meta property="og:description" content="${description}" />`,
      '<meta name="twitter:card" content="summary_large_image" />');
}

function renderPage(template, localPath, { path, route }, language, { search = "", siteUrl, scriptGraph } = {}) {
  const { english, model, assetAttributes } = language;
  const { t } = model;
  const { title, description, slots } = pageContent(language, path, route);
  const active = navParents[route.view] ?? route.view;
  const pageTitle = title === t("Lộ trình AI") ? title : t`${title} | Lộ trình AI`;
  const base = localPath ? "../".repeat(localPath.split("/").length) : "./";
  const canonical = route.canonical ?? path;
  const section = localizedSection(route, english);
  const counterpart = english ? path : englishRoutes.paths.get(path);
  const localUrl = (isEnglish) => {
    const relative = pathHref(isEnglish ? englishRoutes.paths.get(canonical) : canonical);
    if (siteUrl) return new URL(`${isEnglish ? "en/" : ""}${relative}`, siteUrl).href;
    return `${isEnglish === english ? "" : english ? "../" : "en/"}${relative}`;
  };
  // Mô tả đã thoát HTML: của riêng trang, hoặc mô tả mặc định trong mẫu.
  const metaDescription = description
    ? escapeHtml(description)
    : template.match(/<meta\s+name="description"\s+content="([^"]*)"/)[1];
  const headTags = [
    `<link rel="canonical" href="${escapeHtml(localUrl(english))}" />`,
    ...["vi", "en"].map((lang) =>
      `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(localUrl(lang === "en"))}" />`),
    ...(siteUrl
      ? socialTags({ t, english, title, description: metaDescription, url: localUrl(english), siteUrl })
      : []),
  ].join("\n    ");
  if (slots["map-content"]) {
    template = template.replace('data-map-mode="chang-nen-tang">', 'data-map-mode="chang-nen-tang" aria-current="page">');
  }

  const markup = template
    .replace(/<!-- view:([\w-]+) -->([\s\S]*?)<!-- \/view -->/g, (_, name, markup) => name === route.view ? markup : "")
    .replace(/<!-- slot:([\w-]+) -->/g, (_, name) => {
      if (!Object.hasOwn(slots, name)) throw new Error(`Thiếu nội dung ${path}: ${name}`);
      return slots[name];
    })
    .replace('<base href="./" />', `<base href="${base}" />`)
    .replace('<body>', `<body data-view="${route.view}"${assetAttributes}${section ? ` data-section="${escapeHtml(section)}"` : ""}>`)
    .replace(/<title>[^<]*<\/title>/, () => `<title>${escapeHtml(pageTitle)}</title>\n    ${headTags}`)
    .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/, (_, opening, closing) =>
      `${opening}${metaDescription}${closing}`)
    .replace('href="en/" id="language-switch"', () =>
      `href="${english ? "../" : "en/"}${pathHref(counterpart)}${escapeHtml(search)}" id="language-switch"`)
    .replace(`data-view="${active}">`, `data-view="${active}" aria-current="page">`)
    .replace('class="skip-link" href="#main"', () =>
      `class="skip-link" href="${pathHref(localPath)}${escapeHtml(search)}#main"`);
  if (!scriptGraph) return markup;
  const preloads = modulePreloads(scriptGraph, {
    view: route.view,
    english,
    // Khớp điều kiện nạp dữ liệu trong init() của app.js.
    loadsView: interactiveViews.has(route.view) && !slots["map-content"],
    loadsKnowledge: /\sclass="(?:[^"]*\s)?knowledge(?:\s[^"]*)?"/.test(markup),
  });
  return markup.replace(/<script type="module" src="([^"]*)app\.js"><\/script>/, (tag, runtime) =>
    [tag, ...preloads.map((file) => `<link rel="modulepreload" href="${runtime}${file}" />`)].join("\n    "));
}

function renderAlias(target, { legacyFragments, fragment }, search = "") {
  const fallback = escapeHtml(target + search + fragment);
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<title>Continue to AI Roadmap</title>
<link rel="canonical" href="${escapeHtml(target)}">
<script>
  let bookmark = location.hash;
  try { bookmark = decodeURIComponent(bookmark); } catch { /* Keep malformed fragments as written. */ }
  const fragment = !bookmark || ${JSON.stringify(legacyFragments)}.includes(bookmark)
    ? ${JSON.stringify(fragment)} : location.hash;
  location.replace(${JSON.stringify(target)} + location.search + fragment);
</script>
<meta http-equiv="refresh" content="0; url=${fallback}">
<a href="${fallback}">Continue to AI Roadmap</a>
</html>\n`;
}

function writeAlias(root, path, alias) {
  const directory = new URL(pathHref(path), root);
  const target = "../".repeat(path.split("/").length) + pathHref(alias.destination);
  mkdirSync(directory, { recursive: true });
  writeFileSync(new URL("index.html", directory), renderAlias(target, alias));
}

function renderNotFound(base, stylesheet) {
  const panels = languages.map(({ english, model: { t } }) => {
    const lang = english ? "en" : "vi";
    const home = english ? "en/" : "./";
    return `<section class="not-found-panel" lang="${lang}">
      <h1>${t("Không tìm thấy trang")}</h1>
      <form action="${home}" method="get">
        <label for="not-found-search-${lang}">${t("Tìm kiếm kiến thức")}</label>
        <div class="not-found-search">
          <input id="not-found-search-${lang}" name="search" type="search" required>
          <button class="button primary" type="submit">${t("Tìm kiếm")}</button>
        </div>
      </form>
      <a href="${home}">${t("Về lộ trình AI")}</a>
    </section>`;
  }).join("");

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="robots" content="noindex">
    <base href="${escapeHtml(base)}">
    <title>404 · Không tìm thấy trang</title>
    <link rel="stylesheet" href="${stylesheet}">
  </head>
  <body>
    <main class="shell not-found">${panels}</main>
    <script>
      const base = new URL(document.baseURI).pathname;
      const english = /^en(?:\\/|$)/.test(location.pathname.slice(base.length));
      const lang = english ? "en" : "vi";
      document.documentElement.lang = lang;
      for (const panel of document.querySelectorAll(".not-found-panel")) {
        panel.hidden = panel.lang !== lang;
        if (!panel.hidden) document.title = "404 · " + panel.querySelector("h1").textContent;
      }
    </script>
  </body>
</html>`;
}

function combinedStyles(template) {
  return styleSources(template).map((path) => readFileSync(new URL(path, source), "utf8")).join("\n");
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
  const css = combinedStyles(template);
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
  console.log(`Đã tạo ${routes.size + englishRoutes.pages.size} trang Việt–Anh, ${englishRoutes.aliases.size + 1} đường dẫn chuyển hướng và sitemap ${sitemap.length} URL cho ${siteUrl} trong ${directory}/.`);
}

async function serve() {
  const { createResourceApi, uploadOrigins } = await import("./resource-uploads.mjs");
  const dev = process.argv[2] === "dev";
  const port = Number(process.argv[3] ?? (dev ? 5173 : process.env.PORT || 5180));
  const host = dev ? "127.0.0.1" : process.env.HOST || "127.0.0.1";
  const origins = dev ? [] : uploadOrigins();
  const api = createResourceApi({ tracks: new Set(data.roadmap.tracks.map(({ id }) => id)), origins });
  const types = {
    ".css": "text/css; charset=utf-8",
    ".html": "text/html; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".pdf": "application/pdf",
    ".png": "image/png",
    ".webp": "image/webp",
  };
  const stylesheet = "assets/styles/site-dev.css";
  const runtime = "assets/runtime/dev/";
  const contentAssets = new Map(languages.flatMap(({ assets }) => assets.map(({ path, script }) => [path, script])));
  const server = createServer(async (request, response) => {
    if (request.url.startsWith("/api/")) return api.handler(request, response);
    const url = URL.parse(request.url, "http://localhost");
    if (!url) return response.writeHead(400).end();
    const requestPath = routePath(url.pathname.slice(1));
    const english = requestPath === "en" || requestPath.startsWith("en/");
    const path = english ? requestPath.slice(3) : requestPath;
    const language = languages[Number(english)];
    const route = language.pages.get(path);
    response.setHeader("Cache-Control", "no-store");
    try {
      const alias = findAlias(path, english);
      if (alias) {
        const target = `/${english ? "en/" : ""}${pathHref(alias.destination)}`;
        if (alias.fragment) {
          // The browser can preserve an explicit fragment that the HTTP request never includes.
          response.writeHead(200, { "Content-Type": types[".html"] }).end(renderAlias(target, alias, url.search));
        } else {
          response.writeHead(308, { Location: target + url.search }).end();
        }
        return;
      }
      if (route) {
        if (!url.pathname.endsWith("/")) {
          response.writeHead(302, { Location: `/${requestPath ? `${requestPath}/` : ""}${url.search}` }).end();
          return;
        }
        const template = prepareTemplate(sourceHtml(), language, runtime, stylesheet);
        const page = renderPage(template, path, route, language, { search: url.search, scriptGraph: readScriptGraph() });
        response.writeHead(200, { "Content-Type": types[".html"] }).end(page);
        return;
      }
      if (requestPath === stylesheet || contentAssets.has(requestPath)) {
        const bytes = requestPath === stylesheet ? combinedStyles(sourceHtml()) : contentAssets.get(requestPath);
        response.writeHead(200, { "Content-Type": types[extname(requestPath)] }).end(bytes);
        return;
      }
      if (/^assets\/(?:[\w-]+\/)*[\w.-]+$/.test(requestPath)) {
        const filename = requestPath.slice(runtime.length);
        const file = requestPath.startsWith(runtime)
          ? filename === "ui-en.js" ? "assets/content/ui-en.js" : `assets/scripts/${filename}`
          : requestPath;
        const bytes = await readFile(new URL(file, source));
        response.writeHead(200, { "Content-Type": types[extname(file)] ?? "application/octet-stream" }).end(bytes);
        return;
      }
    } catch (error) {
      if (!["ENOENT", "EISDIR"].includes(error.code)) {
        console.error(error);
        response.writeHead(500).end();
        return;
      }
    }
    response.writeHead(404, { "Content-Type": types[".html"] })
      .end(renderNotFound("/", stylesheet));
  });
  server.on("error", (error) => {
    if (error.code === "EADDRINUSE") {
      const command = dev ? "npm run dev" : "npm start";
      console.error(`Cổng ${port} đang được sử dụng. Mở http://${host}:${port}/ hoặc chạy ${command} -- ${port + 1}.`);
    } else {
      console.error(error);
    }
    process.exitCode = 1;
  });
  server.listen(port, host, () => {
    const bound = server.address().port;
    for (const name of new Set([host, "127.0.0.1", "localhost"])) {
      origins.push(new URL(`http://${name}:${bound}`).origin);
    }
    console.log(`http://${host}:${bound}/`);
  });
}

if (process.argv[2] === "build") build();
else if (["dev", "serve"].includes(process.argv[2])) await serve();
else {
  console.error("Cách dùng: node scripts/site.mjs build | dev [cổng] | serve [cổng]");
  process.exitCode = 1;
}
