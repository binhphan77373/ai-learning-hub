import "./diagram-graph.js";
import { mapTrack, renderMapStages } from "./map-views.js";
import { rankMatches, searchable } from "./search-utils.js";
import { moduleHref, projectHref, routePath, routeView, vietnameseMapPath } from "./routes.js";

export function initMaps(model, { $, siteRoot }) {
  const {
    esc, t, html, href, icon, optionList, mapData, paths, pathById, trackById, moduleById, modulesByTrack,
    modules, tracks, projectById, dependentsById, moduleIndex, withPrerequisites, pathModules, pathSummary,
  } = model;
  const dependencyGraph = window.AI_DEPENDENCY_GRAPH;
  let disconnectChain;

  function mapOverview(selection) {
    const path = pathById.get(selection);
    const route = path ? pathModules(path) : [];
    const goals = path ? route.filter((module) => path.goals.includes(module.id)) : [];
    const included = new Set(route.map((module) => module.track));
    const goalTracks = new Set(goals.map((module) => module.track));
    const branch = (id) =>
      mapTrack(
        model, id,
        path && (goalTracks.has(id) ? "goal" : included.has(id) ? "planned" : "outside"),
      );
    const roleOptions = [{ id: "", name: t("Tất cả chuyên ngành") }, ...paths];
    return html`<section class="map-panel" aria-labelledby="branch-title">
      <header class="map-heading branch-heading">
        <div><h2 id="branch-title">Từ nền tảng đến chuyên ngành</h2>
          <p>Chọn mục tiêu để làm nổi các nhánh cần học.</p></div>
        <label class="map-role-field">Mục tiêu học
          <span class="select-field"><select id="map-role">${optionList(roleOptions, path?.id || "")}</select></span>
        </label>
      </header>
      ${path ? routeSummary(path, route, goals) : ""}
      <div class="branch-foundations">
        <h3>Kiến thức nền</h3>
        <div class="foundation-strip">${mapData.foundations.map(branch).join("")}</div>
      </div>
      <h3 class="branch-fork">Nhánh chuyên ngành</h3>
      <div class="branch-tree">${mapData.branches
        .map(
          ([title, ids]) =>
            `<section class="branch-column"><h4>${esc(title)}</h4>${ids.split(" ").map(branch).join("")}</section>`,
        )
        .join("")}
      </div>
    </section>`;
  }

  function routeSummary(path, route, goals) {
    const { project, extra } = pathSummary(path);
    const shared = route.length - extra.length;
    return html`<section class="role-summary" aria-labelledby="role-summary-title">
      <header><div><h3 id="role-summary-title">${esc(path.name)}</h3><p>${esc(path.about)}</p></div>
        <div class="route-counts"><strong>${route.length} học phần trong tuyến</strong>
          <span>${shared} học phần thuộc nền tảng chung${extra.length ? t` · ${extra.length} học phần chuyên sâu` : ""}</span>
          <span>Dự án gợi ý: ${esc(project.name)}</span></div>
      </header>
      <ol class="role-milestones" aria-label="Mốc học phần">
        ${goals.map((module) => `<li><a class="goal-module" href="${href(`so-do/tien-quyet/${module.id}/chuoi/`)}"><span class="lesson-id">${module.id}</span>${esc(module.name)}</a></li>`).join("")}
      </ol>
      <div class="flow-actions"><a class="button primary" href="${href(`ke-hoach/?goal=${path.id}`)}" data-select-plan>${icon("route")} Lập lộ trình</a>
        <a class="button secondary" href="${href(`bang-hoc/?path=${path.id}`)}">Tra bảng học phần</a>
        <a class="button secondary" href="${href(projectHref(project.id))}" data-project="${project.id}">${icon("flask")} Xem dự án gợi ý</a></div>
    </section>`;
  }

  function mapModuleLink(module) {
    const track = trackById.get(module.track);
    return `<li><a class="dependency-link tone-${track.tone}" href="${href(`so-do/tien-quyet/${module.id}/`)}">
      <span class="lesson-id">${module.id} · ${esc(track.name)}</span>
      <strong>${esc(module.name)}</strong></a></li>`;
  }

  function mapDependencies() {
    return html`<section class="map-panel dependency-panel" aria-labelledby="dependency-title">
      <header class="map-heading"><h2 id="dependency-title">Tiên quyết học phần</h2></header>
      <div class="map-controls dependency-controls">
        <label class="map-search">Tìm theo mã, tên hoặc kỹ năng
          <span class="search-field">${icon("search")}<input id="map-search" type="search" placeholder="Ví dụ AG10, RAG, ROS 2…" autocomplete="off" /></span>
        </label>
        <label>Chuyên ngành<span class="select-field"><select id="map-track">${optionList(tracks)}</select></span></label>
        <label>Học phần<span class="select-field"><select id="map-module"></select></span></label>
        <div id="map-search-results" hidden><p id="map-search-count" role="status"></p><ul id="map-search-links"></ul></div>
      </div>
      <div id="dependency-details"></div>
    </section>`;
  }

  function updateMapDependencies(selection, mode) {
    const current = moduleById.get(selection) ?? moduleById.get("RA02");
    const track = trackById.get(current.track);
    const trackSelect = $("#map-track");
    const moduleSelect = $("#map-module");
    if (trackSelect.value !== track.id) trackSelect.value = track.id;
    if (moduleSelect.dataset.track !== track.id) {
      moduleSelect.innerHTML = optionList(modulesByTrack.get(track.id), current.id);
      moduleSelect.dataset.track = track.id;
    }
    if (moduleSelect.value !== current.id) moduleSelect.value = current.id;

    const prerequisites = current.prereq.map((id) => moduleById.get(id));
    const dependents = dependentsById.get(current.id);
    const sequence = withPrerequisites(current.prereq);
    $("#dependency-details").innerHTML = html`<div class="dependency-grid">
        <section class="dependency-current tone-${track.tone}">
          <span class="lesson-id">${current.id} · ${esc(track.name)}</span>
          <h3 id="dependency-current-title" tabindex="-1">${esc(current.name)}</h3>
          <p>${esc(current.skills)}</p>
          <div class="dependency-actions">
            <a class="button primary" href="${href(moduleHref(current.id))}" data-module="${current.id}">Đọc học phần</a>
            ${sequence.length ? html`<button class="button secondary" type="button" data-open-chain aria-controls="map-chain">Xem cả chuỗi</button>` : ""}
          </div>
        </section>
        <section class="dependency-column dependency-before"><h3>Học trước</h3>${
          prerequisites.length
            ? `<ul>${prerequisites.map(mapModuleLink).join("")}</ul>`
            : html`<p>Có thể bắt đầu từ học phần này.</p>`
        }</section>
        <section class="dependency-column dependency-after"><h3>Có thể học tiếp</h3>${
          dependents.length
            ? `<ul>${dependents.map(mapModuleLink).join("")}</ul>`
            : html`<a href="${href(`chuyen-nganh/${track.id}/`)}">Đọc các chặng của ${esc(track.name)}</a>`
        }</section>
      </div>
      ${sequence.length ? prerequisiteChart(sequence, current, mode === "chuoi") : ""}`;
  }

  function prerequisiteChart(sequence, current, expanded) {
    const ranks = dependencyGraph.ranks([...sequence, current]);
    return html`<details class="prerequisite-chain" id="map-chain" data-goal="${current.id}" ${expanded ? "open" : ""}>
      <summary><strong>Chuỗi từ nền tảng</strong><span>${sequence.length} học phần tiên quyết · ${ranks.length} tầng</span></summary>
      ${expanded ? prerequisiteGraph(ranks, current) : ""}
    </details>`;
  }

  function prerequisiteGraph(ranks, current) {
    return html`<div class="graph-toolbar">
        <p class="graph-caption">Các học phần cùng tầng có thể học song song. Đưa con trỏ hoặc dùng Tab để xem liên kết của từng học phần.</p>
        <div class="graph-jumps" aria-label="Di chuyển trong sơ đồ">
          <button class="button secondary" type="button" data-graph-jump="start">Về đầu chuỗi</button>
          <button class="button secondary" type="button" data-graph-jump="goal">Đến học phần đích</button>
        </div>
      </div>
      <div class="graph-viewport" tabindex="0" role="region" aria-label="Chuỗi tiên quyết của ${esc(current.name)}">
        <div class="graph-content" data-dependency-graph>
          <canvas aria-hidden="true"></canvas>
          <ol class="graph-ranks">${ranks
            .map(
              (rank, index) => `
            <li class="graph-rank"><h4>${index === 0 ? t("Bắt đầu") : index === ranks.length - 1 ? t("Học phần đích") : t`Tầng ${index + 1}`}</h4>
              <ul>${rank.map((module) => graphNode(module, current)).join("")}</ul>
            </li>`,
            )
            .join("")}</ol>
        </div>
      </div>`;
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
        const ranks = dependencyGraph.ranks([...withPrerequisites(current.prereq), current]);
        chain.insertAdjacentHTML("beforeend", prerequisiteGraph(ranks, current));
        graph = chain.querySelector("[data-dependency-graph]");
      }
      disconnect = dependencyGraph.connect(graph);
    }

    chain.addEventListener("toggle", sync);
    sync();
    return () => {
      chain.removeEventListener("toggle", sync);
      disconnect?.();
    };
  }

  function graphNode(module, current) {
    const track = trackById.get(module.track);
    const goal = current.id === module.id;
    const data = `data-graph-node="${module.id}" data-prerequisites="${module.prereq.join(" ")}"`;
    const content = `<span class="lesson-id">${module.id} · ${esc(track.name)}</span>
      <strong>${esc(module.name)}</strong>
      <span class="graph-prerequisites">${module.prereq.length ? t`Học sau ${module.prereq.join(", ")}` : t("Có thể học ngay")}</span>`;
    return goal
      ? `<li><a class="dependency-link graph-node graph-goal tone-${track.tone}" ${data} href="${href(moduleHref(module.id))}" data-module="${module.id}">${content}</a></li>`
      : `<li><a class="dependency-link graph-node tone-${track.tone}" ${data} href="${href(`so-do/tien-quyet/${module.id}/chuoi/`)}">${content}</a></li>`;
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

  function mapWorkflow(selection) {
    const current = mapData.flows.find((flow) => flow.id === selection) ?? mapData.flows[0];
    return html`<section class="map-panel" aria-labelledby="workflow-title">
      <header class="map-heading map-heading-actions">
        <div><h2 id="workflow-title">${esc(current.title)}</h2><p>${esc(current.about)}</p></div>
        <label class="map-role-field">Chọn quy trình<span class="select-field"><select id="map-flow">${optionList(
            mapData.flows.map((flow) => ({ id: flow.id, name: flow.title })),
            current.id,
          )}</select></span></label>
      </header>
      <ol class="map-sequence">${current.steps
        .map(
          ([title, id, description], index) =>
            `<li class="map-sequence-item"><span class="map-step-marker" aria-hidden="true">${index + 1}</span>
              <div class="flow-step"><h3>${esc(title)}</h3><p>${esc(description)}</p>
                <a class="map-lesson" href="${href(moduleHref(id))}" data-module="${id}"><span class="lesson-id">${id}</span>${esc(moduleById.get(id).name)}</a></div>
            </li>`,
        )
        .join("")}</ol>
      <div class="flow-actions">
        <a class="button primary" href="${href(projectHref(current.project))}">${icon("flask")} Mở dự án ${current.project}</a>
        <a class="button secondary" href="${href(`chuyen-nganh/${current.track}/`)}">Đọc hướng dẫn chuyên ngành</a>
      </div>
    </section>`;
  }

  const mapPanels = new Map([
    ["tong-quan", mapOverview],
    ["tien-quyet", mapDependencies],
    ["chang-nen-tang", () => renderMapStages(model)],
    ["quy-trinh", mapWorkflow],
  ]);
  // Giữ liên kết cũ tới tab dòng thời gian.
  const mapAliases = { "dong-thoi-gian": "chang-nen-tang" };

  function renderMap(mode, selection, detailMode) {
    const requested = mapAliases[mode] ?? mode;
    const current = mapPanels.has(requested) ? requested : "tong-quan";
    const active = document.activeElement;
    const focused = active?.closest("select")?.id;
    const fromModule = active?.closest(".dependency-link, .map-search-match, .goal-module");
    disconnectChain?.();
    const panel = $("#map-content");
    const changedMode = panel.dataset.mode !== current;
    if (changedMode || current === "tong-quan" || current === "quy-trinh") {
      panel.innerHTML = mapPanels.get(current)(selection);
    }
    if (current === "tien-quyet") updateMapDependencies(selection, detailMode);
    panel.dataset.mode = current;
    const chain = panel.querySelector("#map-chain");
    disconnectChain = chain ? connectPrerequisiteChain(chain) : undefined;
    document.querySelectorAll("[data-map-mode]").forEach((tab) => {
      if (tab.dataset.mapMode === current) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    if (focused === "map-role" || focused === "map-flow") {
      document.getElementById(focused)?.focus({ preventScroll: true });
    } else if (fromModule && current === "tien-quyet") {
      const title = $("#dependency-current-title");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "nearest", behavior: "instant" });
    } else if (changedMode) {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function readRoute() {
    const route = vietnameseMapPath(routePath(location.pathname.slice(siteRoot.pathname.length)));
    const [, mode, selection, detailMode] = route.split("/");
    renderMap(mode, selection, detailMode);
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
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const link = event.target.closest("a[href]");
    if (!link || link.target || link.hasAttribute("download")) return;
    const target = new URL(link.href);
    if (target.origin !== siteRoot.origin || !target.pathname.startsWith(siteRoot.pathname) ||
        routeView(vietnameseMapPath(routePath(target.pathname.slice(siteRoot.pathname.length)))) !== "maps") return;
    event.preventDefault();
    navigate(target);
  });
  window.addEventListener("popstate", readRoute);

  $("#map-content").addEventListener("change", (event) => {
    const { id, value } = event.target;
    if (id === "map-role") navigate(value ? `so-do/tong-quan/${value}/` : "so-do/");
    if (id === "map-track" || id === "map-module") {
      const module = id === "map-track" ? modulesByTrack.get(value)?.[0] : moduleById.get(value);
      if (!module) return;
      const chain = $("#map-chain")?.open && module.prereq.length ? "chuoi/" : "";
      navigate(`so-do/tien-quyet/${module.id}/${chain}`);
    }
    if (id === "map-flow") navigate(`so-do/quy-trinh/${value}/`);
  });

  $("#map-content").addEventListener("input", (event) => {
    if (event.target.id === "map-search") renderMapMatches(event.target.value);
  });

  $("#map-content").addEventListener("keydown", (event) => {
    if (event.target.id !== "map-search" || event.key !== "Enter") return;
    const first = $("#map-search-links a");
    if (!first || $("#map-search-results").hidden) return;
    event.preventDefault();
    first.focus();
    first.click();
  });

  $("#map-content").addEventListener("click", (event) => {
    if (event.target.closest("[data-open-chain]")) {
      const chain = $("#map-chain");
      chain.open = true;
      chain.querySelector("summary").focus({ preventScroll: true });
      chain.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    const jump = event.target.closest("[data-graph-jump]");
    if (!jump) return;
    const node = $(jump.dataset.graphJump === "goal" ? ".graph-goal" : "[data-graph-node]");
    node.focus({ preventScroll: true });
    node.scrollIntoView({ block: "nearest", inline: "nearest", behavior: "instant" });
  });

  readRoute();
}
