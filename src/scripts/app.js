import "./ui/pet.js";
import "./ui/glass.js";
import { initMenu, showStaticView } from "./ui/navigation.js";
import { createCatalogModel, createModel, levels } from "./core/model.js";
import { planScope, savePlanPreferences } from "./planning/plan-preferences.js";
import {
  interactiveViews,
  legacyPath,
  localizedHref,
  routePath,
  routeView,
  viewModules,
  vietnameseMapPath,
} from "./core/routes.js";
import { readFilterQuery, restoreBookmark, restoreControls, writeQuery } from "./core/url-state.js";

const $ = (selector) => document.querySelector(selector);
const siteRoot = new URL(document.baseURI);
const english = document.documentElement.lang === "en";
const view = document.body.dataset.view;
const searchDialog = $("#search-dialog");
const detailDialog = $("#details");
const detailStatus = $("#detail-status");
const mainNav = $(".main-nav");
const languageLink = $("#language-switch");
const skipLink = $(".skip-link");
const otherLanguageRoot = new URL(english ? "../" : "en/", siteRoot);
const isPlainClick = (event) =>
  !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
const context = { $, siteRoot, isPlainClick };

let locale;
let searchCatalog;
let detail;
let pendingDetail;
let search;
let searchController;
const fetchModule = (path) => import(new URL(path, siteRoot).href);

function loadLocale() {
  locale ??= Promise.all([import("./core/locale.js"), english && import("./core/ui-en.js")]).then(() => {
    const { text: t, html } = window.AI_LOCALE.create(english ? window.AI_UI_EN : undefined);
    return { t, html, english };
  });
  return locale;
}

const loadData = async (key) => (await fetchModule(document.body.dataset[key])).default;

async function loadCatalogModel(mode) {
  const [{ tracks, resources }, catalog, fields, translations] = await Promise.all([
    loadData("references"),
    mode === "resources" ? {} : loadData("catalog"),
    mode === "curriculum" ? null : loadData("metadata"),
    loadLocale(),
    import("./ui/icons.js"),
  ]);
  const { modules, projects, projectPlans } = catalog;
  const roadmap = {
    tracks,
    modules,
    projects,
    resources: fields ? resources.map((source) => ({ ...source, ...fields[source.id] })) : resources,
  };
  return createCatalogModel({ roadmap, projectPlans }, { ...translations, icons: window.AI_ICONS });
}

function loadSearchCatalog() {
  searchCatalog ??= loadCatalogModel("search").catch((error) => {
    searchCatalog = undefined;
    throw error;
  });
  return searchCatalog;
}

async function loadModel(catalogPromise) {
  const [catalog, details] = await Promise.all([catalogPromise, loadData("details")]);
  const { paths, moduleDetails, projectDetails, ...data } = details;
  return createModel(
    {
      ...data,
      roadmap: {
        paths,
        modules: catalog.modules.map((module) => ({ ...module, ...moduleDetails[module.id] })),
        projects: catalog.projects.map((project) => ({ ...project, ...projectDetails[project.id] })),
      },
    },
    catalog,
  );
}

async function loadViewModel() {
  if (view === "engineering") return loadLocale();
  if (view === "resources") {
    const [catalog, data] = await Promise.all([loadCatalogModel("resources"), loadData("reading")]);
    const guideReading = new Map(
      data.guideReading.map(([id, entries]) => [id, new Map(entries.map((entry) => [entry.id, entry]))]),
    );
    return { ...catalog, reading: data.reading, guideReading };
  }
  return loadModel(loadCatalogModel("curriculum"));
}

function loadDetail() {
  detail ??= Promise.all([loadModel(loadSearchCatalog()), import("./library/detail.js")])
    .then(([data, { createDetail }]) => createDetail(data, { $, openSearch }))
    .catch((error) => {
      detail = undefined;
      throw error;
    });
  return detail;
}

async function openSearch(resume = false) {
  cancelPendingDetail();
  if (detailDialog.open) detailDialog.close();
  if (!searchDialog.open) searchDialog.showModal();
  const input = $("#global-search");
  input.focus();
  if (!resume) input.select();
  if (searchController) {
    searchController.open(resume);
    return;
  }

  const status = $("#search-status");
  status.hidden = false;
  status.textContent = status.dataset.loading;
  search ??= Promise.all([loadSearchCatalog(), loadData("search"), import("./search/search.js")]).then(
    ([data, supplement, { createSearch }]) => {
      const controller = createSearch(
        data,
        { $, onModule: (id, href) => showDetail("showModule", id, { fromSearch: true }, href) },
        supplement,
      );
      // Dự án trong các kho mã nguồn tải sau khi ô tìm kiếm đã dùng được, để lần mở đầu không phải chờ.
      loadData("codes").then(controller.addCodes, console.error);
      return controller;
    },
  );
  try {
    searchController = await search;
    searchController.open(resume);
  } catch (error) {
    search = undefined;
    status.textContent = status.dataset.error;
    console.error(error);
  }
}

function cancelPendingDetail() {
  if (!pendingDetail) return;
  pendingDetail = undefined;
  document.removeEventListener("focusin", cancelPendingDetail);
  detailStatus.textContent = "";
}

async function showDetail(method, id, options, fallback) {
  if (pendingDetail?.method === method && pendingDetail.id === id) return;
  cancelPendingDetail();
  const request = { method, id };
  pendingDetail = request;
  if (options.fromSearch) detailStatus.textContent = detailStatus.dataset.loading;
  document.addEventListener("focusin", cancelPendingDetail);
  try {
    const controller = await loadDetail();
    if (pendingDetail !== request) return;
    document.removeEventListener("focusin", cancelPendingDetail);
    controller[method](id, options);
  } catch (error) {
    if (pendingDetail !== request) return;
    console.error(error);
    if (fallback) location.assign(fallback);
    else $("#page-status").hidden = false;
  } finally {
    if (pendingDetail === request) cancelPendingDetail();
  }
}

function updateNavigationLinks() {
  let destination = new URL(languageLink.href);
  if (view === "maps") {
    const route = routePath(location.pathname.slice(siteRoot.pathname.length));
    const counterpart = english ? vietnameseMapPath(route) : localizedHref(route, true);
    destination = new URL(`${counterpart}/`, otherLanguageRoot);
  }
  destination.search = location.search;
  languageLink.href = destination.href;
  const content = new URL(location.href);
  content.hash = "main";
  skipLink.href = content.href;
}

function initDialogs() {
  $("#close-search").addEventListener("click", () => searchDialog.close());
  $("#close-detail").addEventListener("click", () => detailDialog.close());
  for (const dialog of [detailDialog, searchDialog]) {
    let pressedBackdrop = false;
    dialog.addEventListener("pointerdown", (event) => {
      pressedBackdrop = event.target === dialog;
    });
    dialog.addEventListener("click", (event) => {
      if (pressedBackdrop && event.target === dialog) dialog.close();
      pressedBackdrop = false;
    });
  }
}

function initPageControls() {
  const toTop = $("#to-top");
  const footer = $(".footer");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const update = () => {
    toTop.hidden = scrollY < 640 || footer.getBoundingClientRect().top < innerHeight;
  };
  const top = () => {
    window.scrollTo({ top: 0, behavior: motion.matches ? "instant" : "smooth" });
    $(".topbar .brand").focus({ preventScroll: true });
  };
  toTop.addEventListener("click", top);
  const footerButton = $("#footer-to-top");
  footerButton.hidden = false;
  footerButton.addEventListener("click", top);
  window.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(document.body);
  initMenu(mainNav, motion);
  update();

  if (/Mac|iPhone|iPad/.test(navigator.platform)) $("#search-shortcut").textContent = "⌘ K";
}

// Cho phép nhập và chọn bộ lọc trong lúc tải dữ liệu. Trang sẽ đọc lại URL
// ngay khi sẵn sàng, kể cả khi người dùng đã bấm Quay lại trong lúc chờ.
function initEarlyFilters() {
  const selectors = {
    table: { q: "module-search", stage: "stage-filter" },
    projects: { q: "project-search", track: "project-track", content: "project-contents" },
    resources: {
      q: "resource-search",
      scope: "resource-scope",
      track: "resource-track",
      origin: "resource-origin",
      kind: "resource-kind",
      sort: "resource-sort",
    },
  }[view];
  if (!selectors) return;
  const fields = Object.fromEntries(Object.entries(selectors).map(([key, id]) => [key, document.getElementById(id)]));
  const controller = new AbortController();
  const { signal } = controller;
  const restore = () => restoreControls(fields, readFilterQuery(fields.stage ? { stage: levels } : {}));
  if (fields.stage) {
    fields.stage.disabled = false;
    const sync = () => document.documentElement.classList.toggle("has-query", Boolean(location.search));
    window.addEventListener("popstate", sync, { signal });
    window.addEventListener("roadmap-query-change", sync, { signal });
    sync();
  }
  const filters = fields.q.closest(".library-filters, .resource-filters");
  if (filters) filters.hidden = false;
  restore();
  window.addEventListener("popstate", restore, { signal });
  for (const [key, field] of Object.entries(fields)) {
    field.addEventListener(
      key === "q" ? "input" : "change",
      () => {
        const updates = { [key]: field.value };
        if (view === "resources") updates.page = "";
        if (view === "projects") updates.catalog = "";
        writeQuery(updates, { replace: key === "q" });
      },
      { signal },
    );
  }
  return controller;
}

function init() {
  restoreBookmark();
  window.addEventListener("popstate", restoreBookmark);
  const gate = $("#replay-gate");
  if (gate) import("./guides/replay-gate.js").then(({ initReplayGate }) => initReplayGate(gate, languageLink));
  const moduleSearch = $("#module-search");
  const earlyFilters = initEarlyFilters();

  // Keep links relative to the language root after same-document map navigation.
  $("base").href = siteRoot.href;
  initDialogs();
  initPageControls();
  updateNavigationLinks();
  const onLocationChange = () => {
    cancelPendingDetail();
    if (detailDialog.open) {
      detailDialog.close();
      $("#main").focus({ preventScroll: true });
    }
    updateNavigationLinks();
  };
  window.addEventListener("popstate", onLocationChange);
  window.addEventListener("roadmap-query-change", onLocationChange);
  window.addEventListener("pagehide", cancelPendingDetail);
  const searchButton = $("#open-search");
  searchButton.addEventListener("click", () => openSearch());
  searchButton.hidden = false;
  const initialSearch = view === "roadmap" && new URLSearchParams(location.search).get("search")?.trim();
  if (initialSearch) {
    $("#global-search").value = initialSearch;
    openSearch();
  }
  skipLink.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;
    event.preventDefault();
    cancelPendingDetail();
    const main = $("#main");
    main.focus({ preventScroll: true });
    main.scrollIntoView({ block: "start", behavior: "instant" });
  });
  document.addEventListener("keydown", (event) => {
    if (event.isComposing || event.keyCode === 229) return;
    if (event.target.closest("#upload-dialog")) return;
    if (event.key === "Escape") cancelPendingDetail();
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchDialog.open) searchDialog.close();
      else openSearch();
      return;
    }
    const interactive = event.target.closest("input,select,textarea,[contenteditable]");
    if (event.key !== "/" || interactive || detailDialog.open || searchDialog.open) return;
    event.preventDefault();
    if (!moduleSearch || !document.documentElement.classList.contains("js")) {
      openSearch();
      return;
    }
    cancelPendingDetail();
    moduleSearch.focus();
  });
  document.addEventListener("click", (event) => {
    if (!isPlainClick(event)) return;
    const planLink = event.target.closest("a[data-select-plan]");
    if (planLink) {
      const { searchParams } = new URL(planLink.href);
      savePlanPreferences({ goal: searchParams.get("goal"), scope: planScope(searchParams.get("scope")) });
      return;
    }
    const trigger = event.target.closest("[data-module], [data-project]");
    if (!trigger) return;
    const { module, project } = trigger.dataset;
    event.preventDefault();
    showDetail(module ? "showModule" : "showProject", module || project, { trigger }, trigger.href);
  });

  const jump = document.body.dataset.section;
  if (jump && !document.getElementById(location.hash.slice(1))) {
    const target = document.getElementById(jump);
    if (target && target.tagName !== "H1") {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }
  if (view === "paths") {
    import("./planning/paths.js")
      .then(({ initPaths }) => initPaths($("#path-cards"), $("#path-scope")))
      .catch((error) => {
        showStaticView();
        console.error(error);
      });
  }
  const knowledge = $(".knowledge");
  if (knowledge) {
    Promise.all([import("./guides/guide-controls.js"), loadLocale()])
      .then(([{ initKnowledge }, { t }]) => initKnowledge(knowledge, t, languageLink))
      .catch(console.error);
  }
  // Prerendered stages use native links. Load the catalog only when a detail or interactive view needs it.
  const prerenderedStages = view === "maps" && $("#map-content > [data-map-panel='chang-nen-tang']");
  if (interactiveViews.has(view) && !prerenderedStages) {
    const section = document.getElementById(`${view}-view`);
    const loading = section.querySelector("[data-view-loading]");
    if (loading) loading.hidden = false;
    // Trang Dự án mở bằng link có bộ lọc cần ngay dữ liệu các kho mã nguồn: tải song song với catalog.
    const query = new URLSearchParams(location.search);
    if (view === "projects" && ["track", "content", "q"].some((name) => query.get(name))) {
      loadData("codes").catch(() => {});
    }
    const { file, init } = viewModules[view];
    Promise.all([loadViewModel(), import(`./${file}`)])
      .then(([data, module]) => {
        earlyFilters?.abort();
        module[init](data, context);
        loading?.remove();
        section.querySelectorAll("[data-view-controls]").forEach((item) => {
          item.hidden = false;
        });
        document.dispatchEvent(new Event("roadmap-view-change"));
      })
      .catch((error) => {
        earlyFilters?.abort();
        showStaticView();
        console.error(error);
      })
      .finally(contentReady);
  } else {
    contentReady();
  }
}

// Báo cho phần trang trí (linh vật) rằng nội dung chính đã xong và có thể tải thêm ảnh.
function contentReady() {
  document.dispatchEvent(new Event("roadmap-content-ready"));
}

const legacy = legacyPath(location.hash);
// English guide aliases resolve older topic IDs to their fixed English slugs.
const legacyTarget =
  legacy !== undefined && english && routeView(legacy) !== "guide" ? localizedHref(legacy, true) : legacy;
if (legacyTarget !== undefined && routePath(location.pathname.slice(siteRoot.pathname.length)) !== legacyTarget) {
  location.replace(new URL((legacyTarget ? `${legacyTarget}/` : "./") + location.search, siteRoot));
} else {
  init();
}
