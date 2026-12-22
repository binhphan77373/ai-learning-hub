import { connect, ranks } from "./diagram-graph.js";
import { createMapViews, mapPage } from "./map-views.js";
import { changePathScope, readPathScope } from "../planning/plan-preferences.js";
import { rankMatches, searchable } from "../search/search-utils.js";
import { localizedHref, routePath, routeView, vietnameseMapPath } from "../core/routes.js";

export function initMaps(model, { $, siteRoot }) {
  const { esc, t, href, optionList, moduleById, modulesByTrack, modules, moduleIndex, withPrerequisites } = model;
  const views = createMapViews(model);
  const panel = $("#map-content");
  const publicRoot = new URL(panel.dataset.siteRoot, siteRoot);
  let disconnectChain;

  function updateMetadata({ title, description, canonical }) {
    const pageUrl = (english) =>
      new URL((english ? "en/" : "") + localizedHref(canonical, english) + "/", publicRoot).href;
    document.title = t`${title} | Lộ trình AI`;
    $('meta[name="description"]').content = description;
    $('link[rel="canonical"]').href = pageUrl(model.english);
    for (const link of document.querySelectorAll('link[rel="alternate"][hreflang]')) {
      link.href = pageUrl(link.hreflang === "en");
    }
    for (const [key, value] of Object.entries({ title, description, url: pageUrl(model.english) })) {
      const tag = $(`meta[property="og:${key}"]`);
      if (tag) tag.content = value;
    }
  }

  function updateMapDependencies(selection, expanded) {
    const current = moduleById.get(selection);
    const trackSelect = $("#map-track");
    const moduleSelect = $("#map-module");
    if (trackSelect.value !== current.track) trackSelect.value = current.track;
    if (moduleSelect.dataset.track !== current.track) {
      moduleSelect.innerHTML = optionList(modulesByTrack.get(current.track), current.id);
      moduleSelect.dataset.track = current.track;
    }
    if (moduleSelect.value !== current.id) moduleSelect.value = current.id;

    $("#dependency-details").innerHTML = views.dependencyDetails(current, expanded);
  }

  function syncChainUrl(chain) {
    const url = new URL(location.href);
    url.pathname = new URL(
      href(`so-do/tien-quyet/${chain.dataset.goal}/${chain.open ? "chuoi/" : ""}`),
      siteRoot,
    ).pathname;
    if (url.href === location.href) return;
    history.replaceState(history.state, "", url);
    window.dispatchEvent(new Event("roadmap-query-change"));
  }

  function connectPrerequisiteChain(chain) {
    let disconnect;
    function sync() {
      if (!chain.open) {
        disconnect?.();
        disconnect = undefined;
        return;
      }
      if (disconnect) return;

      let graph = chain.querySelector("[data-dependency-graph]");
      if (!graph) {
        const current = moduleById.get(chain.dataset.goal);
        const layers = ranks([...withPrerequisites(current.prereq), current]);
        chain.insertAdjacentHTML("beforeend", views.prerequisiteGraph(layers, current));
        graph = chain.querySelector("[data-dependency-graph]");
      }
      disconnect = connect(graph);
    }

    const onToggle = () => {
      syncChainUrl(chain);
      sync();
    };
    chain.addEventListener("toggle", onToggle);
    sync();
    return () => {
      chain.removeEventListener("toggle", onToggle);
      disconnect?.();
    };
  }

  function renderMapMatches(query) {
    const box = $("#map-search-results");
    const key = searchable(query).trim();
    box.hidden = !key;
    if (!key) return;
    const { total, items } = rankMatches(modules, moduleIndex(), key, 8);
    $("#map-search-count").textContent =
      total > 8
        ? t`Hiện 8 trong ${total} học phần. Nhập thêm từ khóa để thu hẹp.`
        : total
          ? t`${total} học phần`
          : t("Không tìm thấy học phần.");
    $("#map-search-links").innerHTML = items
      .map(
        (module) =>
          `<li><a class="map-search-match" href="${href(`so-do/tien-quyet/${module.id}/`)}"><span class="lesson-id">${module.id}</span> ${esc(module.name)}</a></li>`,
      )
      .join("");
  }

  function readRoute() {
    const path = vietnameseMapPath(routePath(location.pathname.slice(siteRoot.pathname.length)));
    const page = mapPage(model, path);
    const { mode, selection, expanded } = page;
    const active = document.activeElement;
    const focused = active?.closest("select")?.id;
    const fromModule = active?.closest(".dependency-link, .map-search-match, .goal-module");
    disconnectChain?.();
    const changedMode = panel.dataset.mode !== mode;
    if (mode === "tien-quyet" && !changedMode) {
      updateMapDependencies(selection, expanded);
    } else {
      panel.innerHTML = views.renderPanel(page, readPathScope());
    }
    panel.dataset.mode = mode;
    updateMetadata(page);
    const chain = $("#map-chain");
    disconnectChain = chain ? connectPrerequisiteChain(chain) : undefined;
    document.querySelectorAll("[data-map-mode]").forEach((tab) => {
      if (tab.dataset.mapMode === mode) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    if (focused === "map-role" || focused === "map-flow" || focused === "path-scope") {
      document.getElementById(focused)?.focus({ preventScroll: true });
    } else if (fromModule && mode === "tien-quyet") {
      const title = $("#dependency-current-title");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (changedMode) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function navigate(destination) {
    const target = new URL(typeof destination === "string" ? href(destination) : destination, siteRoot);
    if (target.href !== location.href) {
      history.pushState(null, "", target);
      window.dispatchEvent(new Event("roadmap-query-change"));
    }
    readRoute();
  }

  document.querySelector("#maps-view").addEventListener("click", (event) => {
    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    const link = event.target.closest("a[href]");
    if (!link || link.target || link.hasAttribute("download")) return;
    if (link.hasAttribute("data-open-chain")) {
      event.preventDefault();
      const chain = $("#map-chain");
      chain.open = true;
      syncChainUrl(chain);
      chain.querySelector("summary").focus({ preventScroll: true });
      chain.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    const target = new URL(link.href);
    if (
      target.origin !== siteRoot.origin ||
      !target.pathname.startsWith(siteRoot.pathname) ||
      routeView(vietnameseMapPath(routePath(target.pathname.slice(siteRoot.pathname.length)))) !== "maps"
    )
      return;
    event.preventDefault();
    navigate(target);
  });
  window.addEventListener("popstate", readRoute);

  panel.addEventListener("change", (event) => {
    const { id, value } = event.target;
    if (id === "map-role") {
      const destination = value ? `so-do/tong-quan/${value}/` : "so-do/";
      navigate(destination + "?scope=" + readPathScope());
    }
    if (id === "path-scope") {
      changePathScope(value);
      readRoute();
    }
    if (id === "map-track" || id === "map-module") {
      const module = id === "map-track" ? modulesByTrack.get(value)?.[0] : moduleById.get(value);
      if (!module) return;
      const chain = $("#map-chain")?.open && module.prereq.length ? "chuoi/" : "";
      navigate(`so-do/tien-quyet/${module.id}/${chain}`);
    }
    if (id === "map-flow") navigate(`so-do/quy-trinh/${value}/`);
  });

  panel.addEventListener("input", (event) => {
    if (event.target.id === "map-search") renderMapMatches(event.target.value);
  });

  panel.addEventListener("keydown", (event) => {
    if (event.target.id !== "map-search" || event.key !== "Enter") return;
    const first = $("#map-search-links a");
    if (!first || $("#map-search-results").hidden) return;
    event.preventDefault();
    first.focus();
    first.click();
  });

  panel.addEventListener("click", (event) => {
    const jump = event.target.closest("[data-graph-jump]");
    if (!jump) return;
    const node = $(jump.dataset.graphJump === "goal" ? ".graph-goal" : "[data-graph-node]");
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  });

  // Giữ nguyên HTML dựng sẵn trừ khi người đọc đã chọn phạm vi rút gọn.
  if (panel.querySelector("[data-select-plan]") && readPathScope() === "lean") readRoute();
  const chain = $("#map-chain");
  if (chain) {
    if (chain.open !== chain.hasAttribute("data-expanded")) syncChainUrl(chain);
    disconnectChain = connectPrerequisiteChain(chain);
  }
  panel.classList.add("is-ready");
}
