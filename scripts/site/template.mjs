import { defaultTreeAdapter as tree, parse, parseFragment, serialize } from "parse5";
import { escapeHtml } from "../../src/scripts/core/model.js";
import { interactiveViews, localizedSection } from "../../src/scripts/core/routes.js";
import { preloadStudy, studyKeys } from "../../src/scripts/engineering/engineering.js";
import { positionMenu, showStaticView, viewAssets } from "../../src/scripts/ui/navigation.js";
import { liveMesh, meshMotion } from "../../src/scripts/ui/wave-mesh.js";
import { modulePreloads, pathHref } from "./assets.mjs";
import { englishRoutes, languages } from "./catalog.mjs";
import { pageContent } from "./content.mjs";
import { studyLibrary } from "./engineering.mjs";

const earlyNavigation = `
      // CSS giữ chỗ cho các điều khiển chờ JavaScript để bố cục không bị đẩy khi chúng hiện ra.
      document.documentElement.classList.add("js");
      // Lưới nền sẽ vẽ trong Worker: không tải ảnh tĩnh thay thế (wave-mesh.js gỡ lớp này nếu không vẽ được).
      if ((${liveMesh})(${JSON.stringify(meshMotion)})) document.documentElement.classList.add("mesh-live");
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
        document.documentElement.classList.add("has-query");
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
`;

const navParents = {
  guide: "roadmap",
  planner: "roadmap",
  foundation: "roadmap",
  project: "projects",
  trend: "trends",
  module: "table",
};

// Đọc cấu trúc HTML một lần cho mỗi kiểu trang. Chỉ các giá trị {{tên}} thay đổi theo URL.
function compileView(template, { english, model, assets, messages, translateMarkup }, view, mode, hasSection) {
  const document = parse(template, {
    onParseError({ code, startLine }) {
      throw new Error(`src/index.html dòng ${startLine}: ${code}`);
    },
  });
  const active = navParents[view] ?? view;
  let matches = 0;

  function visit(node) {
    if (node.nodeName === "#comment") {
      const comment = node.data.trim();
      if (comment.startsWith("slot:")) return tree.createTextNode(`{{${comment.slice(5).trim()}}}`);
    }
    if (node.tagName) {
      const attr = (key) => node.attrs.find(({ name }) => name === key)?.value;
      const page = attr("data-page");
      if (page !== undefined) {
        if (page !== view) return null;
        matches++;
        node.attrs = node.attrs.filter(({ name }) => name !== "data-page");
      }
      if (node.tagName === "body") {
        node.attrs.push({ name: "data-view", value: view });
        for (const { name, path } of assets) {
          node.attrs.push({ name: "data-" + name, value: model.sourceUrl(path) });
        }
        if (hasSection) node.attrs.push({ name: "data-section", value: "{{section}}" });
      }
      if (node.tagName === "a" && (attr("data-view") === active || (mode && attr("data-map-mode") === mode))) {
        node.attrs.push({ name: "aria-current", value: "page" });
      }
      for (const attribute of node.attrs) {
        if (attribute.name === "href") attribute.value = model.href(attribute.value);
        if (["href", "src", "data-src"].includes(attribute.name)) attribute.value = model.sourceUrl(attribute.value);
        if (["srcset", "data-srcset"].includes(attribute.name))
          attribute.value = attribute.value
            .split(/\s*,\s*/)
            .map(model.sourceUrl)
            .join(", ");
      }
      const icon = attr("data-icon");
      if (icon && node.tagName === "span") {
        node.attrs.push({ name: "aria-hidden", value: "true" });
        node.childNodes = parseFragment(model.svgIcon(icon)).childNodes;
        return node;
      }
    }
    if (node.childNodes) node.childNodes = node.childNodes.map(visit).filter(Boolean);
    return node;
  }

  const markup = serialize(visit(document));
  if (matches !== 1) throw new Error(`src/index.html cần đúng một data-page="${view}", tìm thấy ${matches}.`);
  return english ? translateMarkup(markup, { ...messages, "Dự án": "Projects" }) : markup;
}

// minifyScript chỉ được truyền khi build. Máy chủ cục bộ giữ nguyên mã để dễ đọc khi gỡ lỗi.
export function prepareTemplate(template, language, scriptsPath, stylesheet, { minifyScript = (code) => code } = {}) {
  const { english, model, engineeringSource } = language;
  const root = english ? "../" : "";
  const views = new Map();
  const study = [studyKeys, studyLibrary(model), engineeringSource.revision.slice(0, 12)];
  return {
    stylesheet: root + stylesheet,
    runtime: root + scriptsPath,
    earlyNavigation: `<script>${minifyScript(earlyNavigation)}</script>`,
    earlyStudy: `<script>${minifyScript(`(${preloadStudy})(...${JSON.stringify(study)})`)}</script>`,
    menuPosition: `<script>${minifyScript(`(${positionMenu})(document.getElementById("main-nav"), true)`)}</script>`,
    staticView: escapeHtml(minifyScript(`(${showStaticView})()`)),
    forView(view, mode, hasSection) {
      const key = [view, mode, hasSection].join("/");
      if (!views.has(key)) {
        views.set(key, compileView(template, language, view, mode, hasSection));
      }
      return views.get(key);
    },
  };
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
  ]
    .map(([property, content]) => `<meta property="${property}" content="${escapeHtml(content)}" />`)
    .concat(
      `<meta property="og:description" content="${description}" />`,
      '<meta name="twitter:card" content="summary_large_image" />',
    );
}

export function renderPage(
  template,
  localPath,
  { path, route },
  language,
  { search = "", siteUrl, scriptGraph, resourceApi } = {},
) {
  const { english, model } = language;
  const { t } = model;
  const { title, description, slots } = pageContent(language, path, route, resourceApi);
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
  const metaDescription = escapeHtml(description);
  slots.metadata = [
    `<meta name="description" content="${metaDescription}" />`,
    `<title>${escapeHtml(pageTitle)}</title>`,
    `<link rel="canonical" href="${escapeHtml(localUrl(english))}" />`,
    // Bản tiếng Việt là bản gốc, dùng cho người đọc không khớp ngôn ngữ nào (x-default).
    ...[
      ["vi", false],
      ["en", true],
      ["x-default", false],
    ].map(
      ([lang, isEnglish]) => `<link rel="alternate" hreflang="${lang}" href="${escapeHtml(localUrl(isEnglish))}" />`,
    ),
    ...(siteUrl
      ? socialTags({ t, english, title, description: metaDescription, url: localUrl(english), siteUrl })
      : []),
  ].join("\n    ");

  const loadsView = interactiveViews.has(route.view) && slots["map-mode"] !== "chang-nen-tang";
  const preloads = modulePreloads(scriptGraph, {
    view: route.view,
    english,
    loadsView,
    loadsKnowledge: route.view === "guide" && !route.topic && Boolean(model.knowledge[route.id]?.length),
  }).map((file) => template.runtime + file);
  if (loadsView) {
    const names = viewAssets(route.view);
    for (const { name, path } of language.assets) {
      if (names.includes(name)) preloads.push((english ? "../" : "") + path);
    }
  }
  const lang = english ? "en" : "vi";
  const other = english ? "vi" : "en";
  Object.assign(slots, {
    lang,
    base,
    stylesheet: template.stylesheet,
    "early-navigation": template.earlyNavigation + (route.view === "engineering" ? template.earlyStudy : ""),
    "menu-position": `${template.menuPosition}
    <script type="module" async src="${template.runtime}ui/wave-mesh.js" onerror="document.documentElement.classList.remove('mesh-live')"></script>`,
    "other-lang": other,
    "other-name": english ? "Tiếng Việt" : "English",
    "language-url": `${english ? "../" : "en/"}${pathHref(counterpart)}${escapeHtml(search)}`,
    "skip-target": `${pathHref(localPath)}${escapeHtml(search)}#main`,
    "site-root": escapeHtml(siteUrl ?? (english ? "../" : "./")),
    section: escapeHtml(section),
    brand: english ? '<span class="brand-accent">AI</span> Roadmap' : 'Lộ trình<span class="brand-accent"> AI</span>',
    scripts: [
      `<script type="module" src="${template.runtime}app.js" onerror="${template.staticView}"></script>`,
      ...preloads.map((file) => `<link rel="modulepreload" href="${file}" />`),
      // Danh sách tài liệu chung ở máy chủ khác, nên hỏi ngay thay vì đợi mã của trang chạy xong.
      ...(slots["resource-api"]
        ? [`<link rel="preload" as="fetch" href="${slots["resource-api"]}" crossorigin />`]
        : []),
    ].join("\n    "),
  });
  return template
    .forView(route.view, slots["map-mode"], Boolean(section))
    .replace(/\{\{\s*([\w-]+)\s*\}\}/g, (_, name) => {
      if (!Object.hasOwn(slots, name)) throw new Error(`Thiếu nội dung ${path}: ${name}`);
      return slots[name];
    });
}

export function renderAlias(target, { english, legacyFragments }, search = "") {
  const fallback = escapeHtml(target + search);
  const label = english ? "Continue to AI Roadmap" : "Tiếp tục tới Lộ trình AI";
  return `<!doctype html>
<html lang="${english ? "en" : "vi"}">
<meta charset="utf-8">
<title>${label}</title>
<link rel="canonical" href="${escapeHtml(target)}">
<script>
  let bookmark = location.hash;
  try { bookmark = decodeURIComponent(bookmark); } catch { /* Keep malformed fragments as written. */ }
  const fragment = ${JSON.stringify(legacyFragments)}.includes(bookmark) ? "" : location.hash;
  location.replace(${JSON.stringify(target)} + location.search + fragment);
</script>
<meta http-equiv="refresh" content="0; url=${fallback}">
<a href="${fallback}">${label}</a>
</html>\n`;
}

export function renderNotFound(base, stylesheet) {
  const panels = languages
    .map(({ english, model: { t } }) => {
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
    })
    .join("");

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
    <div class="wave-mesh" aria-hidden="true"></div>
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
