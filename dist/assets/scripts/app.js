"use strict";

(() => {
  const english = document.documentElement.lang === "en";
  const { text: t, html, localize } = window.AI_LOCALE.create(
    english ? window.AI_UI_EN : undefined,
    english ? window.AI_CONTENT_EN : undefined,
  );
  const { tracks, modules, resources, projects, paths } = localize(window.ROADMAP);
  const { groups, guides, research } = localize(window.AI_GUIDES);
  const mapData = localize(window.AI_MAPS);
  const projectPlans = localize(window.AI_PROJECT_PLANS);
  const trends = localize(window.AI_TRENDS ?? []);
  const knowledge = localize(window.AI_KNOWLEDGE);
  const dependencyGraph = window.AI_DEPENDENCY_GRAPH;
  let disconnectChain;
  const $ = (selector) => document.querySelector(selector);
  const siteRoot = new URL(document.baseURI);
  // Sau khi đổi đường dẫn bằng History API, liên kết và tài nguyên vẫn tính từ gốc của site.
  const base = $("base");
  if (base) base.href = siteRoot.href;
  const mainNav = $(".main-nav");
  const languageLink = $("#language-switch");
  const otherLanguageRoot = new URL(english ? "../" : "en/", siteRoot);
  // Tài liệu lưu trong site (assets/...) nằm ở gốc chung, bản tiếng Anh cũng dùng chung tệp này.
  const assetRoot = new URL(english ? "../" : "./", siteRoot);
  const sourceUrl = (url) => (/^[a-z][a-z\d+.-]*:/i.test(url) ? url : new URL(url, assetRoot).href);
  const trackById = new Map(tracks.map((track) => [track.id, track]));
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const modulesByTrack = new Map(tracks.map((track) => [track.id, []]));
  const dependentsById = new Map(modules.map((module) => [module.id, []]));
  for (const module of modules) {
    modulesByTrack.get(module.track).push(module);
    for (const prerequisite of module.prereq) dependentsById.get(prerequisite).push(module);
  }
  const sourceById = new Map(resources.map((source) => [source.id, source]));
  const projectById = new Map(projects.map((project) => [project.id, project]));
  const trendById = new Map(trends.map((trend) => [trend.id, trend]));
  const pathById = new Map(paths.map((path) => [path.id, path]));
  const guideById = new Map(guides.map((guide) => [guide.id, guide]));
  // Các chặng nền tảng chung, xếp theo thứ tự tiên quyết.
  const stages = mapData.stages.map((stage) => ({
    ...stage,
    modules: stage.modules.split(" ").map((id) => moduleById.get(id)),
  }));
  const coreRoute = stages.flatMap((stage) => stage.modules);
  const coreIds = new Set(coreRoute.map((module) => module.id));
  const stageIndex = new Map(
    stages.flatMap((stage, index) => stage.modules.map((module) => [module.id, index])),
  );
  const guideSourceIds = new Map(
    guides.map((guide) => [
      guide.id,
      new Set(guide.steps.flatMap((step) => step.reading.map((reading) => reading.id))),
    ]),
  );
  const featuredIds = new Set([
    ...[...guideSourceIds.values()].flatMap((ids) => [...ids]),
    ...trends.flatMap((trend) => trend.refs),
  ]);
  const featuredResources = [...featuredIds].map((id) => sourceById.get(id));
  const headers = {
    roadmap: "",
    maps: "so-do",
    trends: "xu-the",
    paths: "huong-hoc",
    projects: "du-an",
    resources: "tai-lieu",
    table: "bang-hoc",
  };
  const levels = { "Nền tảng": "foundation", "Trung cấp": "intermediate", "Nâng cao": "advanced" };
  const iconPaths = window.AI_ICONS;
  const state = { view: null, viewId: "", track: "", path: "", query: "", stage: "", shown: [] };
  let roadmapReady = false;
  let tableReady = false;

  const esc = (value) =>
    String(value).replace(
      /[&<>"']/g,
      (character) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[character],
    );
  // Icon SVG nhúng (UIcons của Flaticon, xem assets/scripts/icons.js).
  const svgIcon = (name) =>
    `<svg viewBox="0 0 24 24" focusable="false"><path d="${iconPaths[name] ?? ""}"/></svg>`;
  const icon = (name) => `<span data-icon="${name}" aria-hidden="true">${svgIcon(name)}</span>`;
  function initIcons() {
    document.querySelectorAll("[data-icon]:empty").forEach((span) => {
      span.setAttribute("aria-hidden", "true");
      span.innerHTML = svgIcon(span.dataset.icon);
    });
  }

  function normalized(text) {
    return String(text).toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").replace(/đ/g, "d");
  }

  function searchable(text) {
    return normalized(text).replace(/[^a-z0-9]+/g, " ");
  }

  function searchTerms(query) {
    return query ? query.split(/\s+/) : [];
  }

  function matches(terms, index) {
    return terms.every((term) => index.includes(term));
  }

  function searchIndex(items, describe) {
    let index;
    return () => index ??= new Map(items.map((item) => [item.id, { text: searchable(describe(item)) }]));
  }

  // Thứ hạng kết quả: trùng mã, tên bắt đầu bằng từ khóa, khớp đầu một từ trong tên,
  // khớp đầu một từ trong nội dung, cuối cùng là chỉ khớp chuỗi con (ví dụ "rag" trong "coverage").
  function relevance(key, word, item, entry) {
    const id = entry.id ??= normalized(item.id);
    if (key === id) return 0;
    const name = entry.name ??= searchable(item.name);
    if (name.startsWith(key)) return 1;
    if (name.includes(word)) return 2;
    if (entry.text.startsWith(key) || entry.text.includes(word)) return 3;
    return 4;
  }

  function rankMatches(items, index, key, limit = items.length) {
    const terms = searchTerms(key);
    const word = ` ${key}`;
    const ranks = [[], [], [], [], []];
    let total = 0;
    for (const item of items) {
      const entry = index.get(item.id);
      if (!matches(terms, entry.text)) continue;
      total++;
      const group = ranks[relevance(key, word, item, entry)];
      if (group.length < limit) group.push(item);
    }
    return { total, score: ranks.findIndex((group) => group.length), items: ranks.flat().slice(0, limit) };
  }

  const moduleIndex = searchIndex(modules, (module) => [
    module.id,
    module.name,
    trackById.get(module.track).name,
    module.skills,
    module.tools,
    module.practice,
    ...module.refs.map((id) => sourceById.get(id).name),
  ].join(" "));
  const resourceIndex = searchIndex(resources,
    (source) => [source.name, source.note, t(source.kind), source.url, trackById.get(source.track).name].join(" "),
  );

  function withPrerequisites(ids) {
    const required = new Set();
    const add = (id) => {
      if (required.has(id)) return;
      moduleById.get(id).prereq.forEach(add);
      required.add(id);
    };
    ids.forEach(add);
    return [...required].map((id) => moduleById.get(id));
  }

  function pathModules(path) {
    if (path.id === "core") return coreRoute;
    return withPrerequisites(path.goals.concat(projectById.get(path.project).prereq));
  }

  function renderTracks() {
    const opts = [
      { id: "", name: t("Tất cả học phần"), icon: "all", tone: "blue", count: modules.length },
      ...tracks.map((track) => ({
        ...track,
        count: modulesByTrack.get(track.id).length,
      })),
    ];
    $("#track-filters").innerHTML = opts
      .map(
        (track) =>
          `<button class="track-filter tone-${track.tone}" type="button" data-track="${track.id}" aria-pressed="false" title="${esc(track.description || track.name)}">
        ${icon(track.icon)}<span>${esc(track.name)}</span><span class="track-count">${track.count}</span>
      </button>`,
      )
      .join("");
  }

  const moduleTableBody = $("#module-rows");
  const moduleRows = new Map();
  // Bảng nền tảng hiển thị tên chặng trong phần mô tả của hàng.
  const coreModuleRows = new Map();
  let showCoreStages = false;

  function setModuleRows(shown, core) {
    const cache = core ? coreModuleRows : moduleRows;
    const missing = shown.filter((module) => !cache.has(module.id));
    if (missing.length) {
      const allMissing = missing.length === shown.length;
      const buffer = allMissing ? moduleTableBody : document.createElement("tbody");
      buffer.innerHTML = missing.map((module) => {
        const stage = stageIndex.get(module.id);
        const subtitle = [
          core && stage !== undefined
            ? t`Chặng ${stage + 1}: ${stages[stage].title}`
            : trackById.get(module.track).name,
          module.skills,
        ].join(" · ");
        return `<tr>
        <td><button class="lesson-title" type="button" data-module="${module.id}"><span class="lesson-id">${module.id}</span><span>${esc(module.name)}</span></button>
          <div class="lesson-sub">${esc(subtitle)}</div></td>
        <td><span class="level ${levels[module.stage]}">${t(module.stage)}</span></td>
        <td class="prereq-ids">${module.prereq.length ? module.prereq.join(", ") : "—"}</td>
      </tr>`;
      }).join("");
      missing.forEach((module, index) => cache.set(module.id, buffer.rows[index]));
      if (allMissing) return;
    }
    moduleTableBody.replaceChildren(...shown.map((module) => cache.get(module.id)));
  }

  function renderRows(resetScroll = false) {
    if (!tableReady) {
      renderTracks();
      tableReady = true;
    }
    const path = pathById.get(state.path);
    const available = path ? pathModules(path) : modules;
    const terms = searchTerms(searchable(state.query).trim());
    const index = terms.length ? moduleIndex() : null;
    const shown = available.filter(
      (module) =>
        (!state.track || module.track === state.track) &&
        (!state.stage || module.stage === state.stage) &&
        (!index || matches(terms, index.get(module.id).text)),
    );
    const core = path?.id === "core";
    if (core !== showCoreStages || shown.length !== state.shown.length ||
        shown.some((module, index) => module !== state.shown[index])) {
      setModuleRows(shown, core);
      showCoreStages = core;
    }
    state.shown = shown;

    const activeTags = [path?.name, state.track && trackById.get(state.track).name].filter(Boolean);
    const countText = t`${state.shown.length} học phần`;
    $("#active-filter").innerHTML =
      activeTags.map((tag) => `<span class="filter-chip">${esc(tag)}</span>`).join("") +
      `<span>${countText}</span>`;
    $("#clear-filters").hidden = !(state.track || state.path || state.query || state.stage);
    $("#export-csv").disabled = state.shown.length === 0;
    $("#module-empty").hidden = state.shown.length > 0;
    $(".sheet-scroll").hidden = state.shown.length === 0;
    if (resetScroll) $(".sheet-scroll").scrollTop = 0;
    document
      .querySelectorAll("#track-filters [data-track]")
      .forEach((button) =>
        button.setAttribute(
          "aria-pressed",
          String(!state.path && button.dataset.track === state.track),
        ),
      );
  }

  function resetFilters() {
    Object.assign(state, { track: "", path: "", query: "", stage: "" });
    $("#module-search").value = "";
    $("#stage-filter").value = "";
  }

  function showTable(options) {
    resetFilters();
    Object.assign(state, options);
    const needsRefresh = tableReady;
    navigate("bang-hoc/");
    if (needsRefresh) renderRows(true);
    $("#table-title").focus();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function sourceAnchor(source) {
    return `<a href="${esc(sourceUrl(source.url))}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`;
  }

  function mapTrack(id, relation = "") {
    const track = trackById.get(id);
    const labels = { goal: t("Nhánh có mốc học"), planned: t("Có trong tuyến") };
    return `<a class="branch-link tone-${track.tone}" ${relation ? `data-relation="${relation}"` : ""} href="chuyen-nganh/${id}/">
      ${icon(track.icon)}<span>${esc(track.name)}${labels[relation] ? `<small>${labels[relation]}</small>` : ""}</span>
    </a>`;
  }

  function mapOverview(selection) {
    const path = pathById.get(selection);
    const route = path ? pathModules(path) : [];
    const goals = path ? route.filter((module) => path.goals.includes(module.id)) : [];
    const included = new Set(route.map((module) => module.track));
    const goalTracks = new Set(goals.map((module) => module.track));
    const branch = (id) =>
      mapTrack(
        id,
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
        ${goals.map((module) => `<li><a class="goal-module" href="so-do/tien-quyet/${module.id}/chuoi/"><span class="lesson-id">${module.id}</span>${esc(module.name)}</a></li>`).join("")}
      </ol>
      <div class="flow-actions"><button type="button" class="button primary" data-plan-goal="${path.id}">${icon("route")} Lập lộ trình</button>
        <button type="button" class="button secondary" data-path="${path.id}">Tra bảng học phần</button>
        <button type="button" class="button secondary" data-project="${project.id}">${icon("flask")} Xem dự án gợi ý</button></div>
    </section>`;
  }

  function optionList(options, selected) {
    return options
      .map(
        ({ id, name }) =>
          `<option value="${esc(id)}"${selected === id ? " selected" : ""}>${esc(name)}</option>`,
      )
      .join("");
  }

  function mapModuleLink(module) {
    const track = trackById.get(module.track);
    return `<li><a class="dependency-link tone-${track.tone}" href="so-do/tien-quyet/${module.id}/">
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
            <button class="button primary" type="button" data-module="${current.id}">Đọc học phần</button>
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
            : html`<a href="chuyen-nganh/${track.id}/">Đọc các chặng của ${esc(track.name)}</a>`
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
      ? `<li><button class="dependency-link graph-node graph-goal tone-${track.tone}" ${data} data-module="${module.id}" type="button">${content}</button></li>`
      : `<li><a class="dependency-link graph-node tone-${track.tone}" ${data} href="so-do/tien-quyet/${module.id}/chuoi/">${content}</a></li>`;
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
          `<li><a class="map-search-match" href="so-do/tien-quyet/${module.id}/"><span class="lesson-id">${module.id}</span> ${esc(module.name)}</a></li>`,
      )
      .join("");
  }

  function mapStages() {
    return html`<section class="map-panel" aria-labelledby="stages-title">
      <header class="map-heading map-heading-actions">
        <div><h2 id="stages-title">Các chặng nền tảng chung</h2>
          <p>${coreRoute.length} học phần theo thứ tự tiên quyết. Mở từng chặng để xem nội dung.</p></div>
        <button type="button" class="button secondary" data-path="core">${icon("all")} Mở bảng học phần nền tảng</button>
      </header>
      <ol class="map-sequence">${stages
        .map(
          (stage, index) => html`<li class="map-sequence-item">
          <span class="map-step-marker" aria-hidden="true">${index + 1}</span>
          <details class="map-stage" ${index === 0 ? "open" : ""}>
            <summary><span><strong>${esc(stage.title)}</strong><span class="map-stage-outcome">${esc(stage.result)}</span></span><span class="map-stage-count">${stage.modules.length} học phần</span></summary>
            <ul>${stage.modules
              .map(
                (module) =>
                  `<li><button class="map-lesson" type="button" data-module="${module.id}"><span class="lesson-id">${module.id}</span>${esc(module.name)}</button></li>`,
              )
              .join("")}</ul>
            <div class="phase-tracks">${stage.tracks.map((id) => mapTrack(id)).join("")}</div>
          </details>
        </li>`,
        )
        .join("")}</ol>
    </section>`;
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
                <button class="map-lesson" type="button" data-module="${id}"><span class="lesson-id">${id}</span>${esc(moduleById.get(id).name)}</button></div>
            </li>`,
        )
        .join("")}</ol>
      <div class="flow-actions">
        <a class="button primary" href="${projectHref(current.project)}">${icon("flask")} Mở dự án ${current.project}</a>
        <a class="button secondary" href="chuyen-nganh/${current.track}/">Đọc hướng dẫn chuyên ngành</a>
      </div>
    </section>`;
  }

  const mapPanels = new Map([
    ["tong-quan", mapOverview],
    ["tien-quyet", mapDependencies],
    ["chang-nen-tang", mapStages],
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
    if (changedMode || current !== "tien-quyet") panel.innerHTML = mapPanels.get(current)(selection);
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

  function renderGuideIndex() {
    $("#guide-index").innerHTML = groups
      .map(
        ([title, ids]) =>
          `<section class="guide-group">
        <h2>${esc(title)}</h2>
        <div class="guide-cards">${ids
          .split(" ")
          .map((id) => {
            const track = trackById.get(id);
            const count = modulesByTrack.get(id).length;
            return html`<a class="guide-card" href="chuyen-nganh/${id}/">
            <span class="card-icon tone-${track.tone}">${icon(track.icon)}</span>
            <strong>${esc(track.name)}</strong>
            <span class="guide-summary">${esc(track.description)}</span>
            <span class="guide-count">${count} học phần · ${(knowledge[id] ?? []).length} chủ đề</span>
          </a>`;
          })
          .join("")}</div>
      </section>`,
      )
      .join("");
  }

  function renderGuide(id) {
    const guide = guideById.get(id);
    const track = trackById.get(id);
    const project = projectById.get(guide.project);
    $("#guide-view").innerHTML = html`
      <p class="guide-breadcrumb"><a href="./">Lộ trình</a> / ${esc(track.name)}</p>
      <article>
        <header class="guide-header roadmap-pet-host">
          <div class="roadmap-pet-dock"></div>
          <h1 id="guide-title" tabindex="-1">${esc(guide.title)}</h1>
          <p>${esc(guide.start)}</p>
        </header>
        <div class="guide-layout">
          <section class="guide-body" aria-labelledby="guide-sequence">
            <h2 id="guide-sequence">Thứ tự học</h2>
            <ol>${guide.steps
              .map(
                (step) => `
              <li class="guide-step">
                <h3>${esc(step.title)}</h3>
                <p>${esc(step.body)}</p>
                <ul class="step-sources">${step.reading
                  .map(
                    (reading) =>
                      `<li>${esc(reading.note)}${/[.!?]$/.test(reading.note) ? "" : "."} ${sourceAnchor(sourceById.get(reading.id))}</li>`,
                  )
                  .join("")}</ul>
                ${prerequisiteLinks(step.modules, "")}
              </li>`,
              )
              .join("")}
            </ol>
            ${research[id] ? renderGuideResearch(id) : ""}
            ${knowledgeSection(id)}
          </section>
          <aside class="guide-aside">
            <section><h2>Sản phẩm thực hành</h2><p>${esc(guide.outcome)}</p>${
              project
                ? html`<button class="button secondary" data-project="${project.id}" type="button">Xem đề bài dự án</button>`
                : ""
            }</section>
            <section><h2>Điểm cần kiểm chứng</h2><p>${esc(guide.check)}</p></section>
            <section><h2>Học tiếp</h2><ul class="related-links">${guide.related
              .map(
                (related) =>
                  `<li><a href="chuyen-nganh/${related}/">${esc(trackById.get(related).name)}</a></li>`,
              )
              .join("")}</ul></section>
            ${research[id] ? html`<a class="button secondary" href="chuyen-nganh/${id}/nghien-cuu/">Nghiên cứu chuyên sâu</a>` : ""}
            <a class="button secondary" href="chuyen-nganh/${id}/kien-thuc/">${icon("list")} Bản đồ kiến thức</a>
            <a class="button secondary" href="so-do/tien-quyet/${guide.steps[0].modules[0]}/">${icon("network")} Sơ đồ tiên quyết</a>
            <button class="button secondary" type="button" data-guide-table="${id}">${icon("all")} Tra bảng học phần</button>
          </aside>
        </div>
      </article>`;
    initKnowledge(id);
  }

  function renderGuideResearch(id) {
    return html`<section class="guide-research" id="${id}-nghien-cuu" tabindex="-1" aria-labelledby="${id}-research-title">
      <header class="roadmap-pet-subheading">
        <h2 id="${id}-research-title">Nghiên cứu chuyên sâu</h2>
        <div class="roadmap-pet-dock"></div>
      </header>
      ${research[id]
        .map(({ title, paragraphs, table, refs }, index) => html`
        <details class="research-topic"${index === 0 ? " open" : ""}>
          <summary>${esc(title)}</summary>
          <div class="research-body">
            ${paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
            ${table ? `<div class="research-table" role="region" aria-label="${esc(table.caption)}" tabindex="0">
              <table>
                <caption>${esc(table.caption)}</caption>
                <thead><tr>${table.headings.map((heading) => `<th scope="col">${esc(heading)}</th>`).join("")}</tr></thead>
                <tbody>${table.rows.map(([label, ...cells]) => `
                  <tr><th scope="row">${esc(label)}</th>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>
                `).join("")}</tbody>
              </table>
            </div>` : ""}
            <ul class="research-sources" aria-label="Tài liệu gốc">
              ${refs.map((ref) => `<li>${sourceAnchor(sourceById.get(ref))}</li>`).join("")}
            </ul>
          </div>
        </details>`)
        .join("")}
    </section>`;
  }

  // Bản đồ kiến thức: chủ đề → các mục cần nắm, kèm học phần liên quan.
  function knowledgeSection(id) {
    const topics = knowledge[id] ?? [];
    if (!topics.length) return "";
    const itemCount = topics.reduce((sum, topic) => sum + topic.items.length, 0);
    return html`<section class="knowledge" id="${id}-kien-thuc" aria-labelledby="${id}-kien-thuc-title">
      <header class="roadmap-pet-subheading">
        <h2 id="${id}-kien-thuc-title">Bản đồ kiến thức</h2>
        <div class="roadmap-pet-dock"></div>
      </header>
      <p class="knowledge-intro">${topics.length} chủ đề với ${itemCount} mục kiến thức cần nắm. Học phần liên quan nằm dưới mỗi chủ đề.</p>
      <div class="knowledge-controls">
        <label class="search-field">${icon("search")}
          <input type="search" data-knowledge-search aria-label="Tìm trong bản đồ kiến thức" aria-controls="${id}-kien-thuc-list" placeholder="Tìm chủ đề, khái niệm, mã học phần…" />
        </label>
        <button type="button" class="button secondary" data-knowledge-toggle aria-controls="${id}-kien-thuc-list">Mở tất cả</button>
      </div>
      <p class="knowledge-status" role="status" data-knowledge-status></p>
      <ol class="knowledge-topics" id="${id}-kien-thuc-list">${topics
        .map(
          (topic, index) => `<li class="knowledge-topic" id="${id}-kien-thuc-${index + 1}" data-knowledge-index="${index}">
          <details><summary>${esc(topic.title)}</summary></details>
        </li>`,
        )
        .join("")}</ol>
    </section>`;
  }

  function fillKnowledgeTopic(id, card) {
    const details = card.firstElementChild;
    if (details.childElementCount > 1) return details;
    const index = Number(card.dataset.knowledgeIndex);
    const topic = knowledge[id][index];
    const anchor = `kien-thuc-${index + 1}`;
    details.insertAdjacentHTML("beforeend", html`<div class="knowledge-detail">
      <ul class="knowledge-items">${topic.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
      ${prerequisiteLinks(topic.modules, "")}
      <a class="knowledge-link" href="chuyen-nganh/${id}/${anchor}/">Liên kết chủ đề</a>
    </div>`);
    return details;
  }

  function initKnowledge(id) {
    const section = document.getElementById(`${id}-kien-thuc`);
    if (!section) return;
    const cards = [...section.querySelectorAll(".knowledge-topic")];
    const input = section.querySelector("[data-knowledge-search]");
    const toggle = section.querySelector("[data-knowledge-toggle]");
    const status = section.querySelector("[data-knowledge-status]");
    let visibleCards = cards;
    let index;
    const allOpen = () => visibleCards.every((card) => card.firstElementChild.open);

    function updateToggle() {
      toggle.disabled = !visibleCards.length;
      toggle.textContent = t(visibleCards.length && allOpen() ? "Thu gọn tất cả" : "Mở tất cả");
    }

    input.addEventListener("input", () => {
      const terms = searchTerms(searchable(input.value).trim());
      if (terms.length) {
        index ??= knowledge[id].map(({ title, items, modules }) => searchable([
          title, ...items, ...modules.map((code) => `${code} ${moduleById.get(code).name}`),
        ].join(" ")));
      }
      visibleCards = cards.filter((card, position) => {
        card.hidden = terms.length > 0 && !matches(terms, index[position]);
        return !card.hidden;
      });
      status.textContent = "";
      if (terms.length) {
        status.textContent = visibleCards.length
          ? t`Hiển thị ${visibleCards.length} trong ${cards.length} chủ đề`
          : t("Không tìm thấy chủ đề");
      }
      updateToggle();
    });

    section.addEventListener("toggle", (event) => {
      const details = event.target;
      if (details.open) fillKnowledgeTopic(id, details.parentElement);
      updateToggle();
    }, true);

    toggle.addEventListener("click", () => {
      const open = !allOpen();
      for (const card of visibleCards) {
        const details = open ? fillKnowledgeTopic(id, card) : card.firstElementChild;
        details.open = open;
      }
      updateToggle();
    });
  }

  function configureDropdown(element, options) {
    for (const [value, display] of options) {
      element.add(new Option(display, value));
    }
  }

  function renderPaths() {
    $("#path-cards").innerHTML = paths
      .map((path) => {
        const goals = path.goals
          .map(
            (id) =>
              `<button type="button" data-module="${id}">${esc(moduleById.get(id).name)}</button>`,
          )
          .join("");
        return html`<article class="card">
        <div class="card-icon tone-blue">${icon(path.icon)}</div>
        <h3>${esc(path.name)}</h3>
        <div class="card-meta">${esc(pathMeta(path))}</div>
        <p>${esc(path.about)}</p><div class="detail-links path-goals">${goals}</div>
        <div class="card-footer"><button class="button primary" type="button" data-plan-goal="${path.id}">Lập lộ trình</button>
          <button class="button secondary" type="button" data-path="${path.id}">Mở bảng học</button>
          <button class="button secondary" type="button" data-project="${path.project}">Dự án gợi ý</button></div>
      </article>`;
      })
      .join("");
  }

  function projectHref(id) {
    return `du-an/${id}/`;
  }

  function renderProjects() {
    const trackFilter = $("#project-track").value;
    const contents = $("#project-contents").value;
    const query = searchable($("#project-search").value).trim();
    const available = projects.filter((project) => {
      const meetsContents =
        !contents || (contents === "plans" ? projectPlans[project.id] : project.examples.length);
      return (!trackFilter || project.track === trackFilter) && meetsContents;
    });
    const shown = query ? rankMatches(available, projectIndex(), query).items : available;
    $("#project-result-count").textContent = t`${shown.length} dự án`;
    $("#project-cards").innerHTML = shown.length
      ? shown
          .map((project) => {
            const track = trackById.get(project.track);
            const buttonLabel = projectPlans[project.id]
              ? t("Xem kế hoạch thực hành")
              : project.examples.length
                ? t("Xem đề bài và mã mẫu")
                : t("Xem đề bài");
            return html`<article class="card">
        <div class="card-icon tone-${track.tone}">${icon(track.icon)}</div>
        <div class="card-meta"><span class="lesson-id">${project.id}</span> · ${esc(track.name)} · ${withPrerequisites(project.prereq).length} học phần kèm tiên quyết</div>
        <h3>${esc(project.name)}</h3><p>${esc(project.deliver)}</p>
        <div class="card-footer"><a class="button secondary" href="${projectHref(project.id)}" aria-label="${buttonLabel} ${esc(project.name)}">${buttonLabel}</a></div>
      </article>`;
          })
          .join("")
      : html`<div class="empty"><h3>Không tìm thấy dự án</h3><p>Thử từ khóa hoặc chuyên ngành khác.</p></div>`;
  }

  const resourcePageSize = 24;
  const resourceCount = $("#resource-count");
  const resourcePagination = $("#resource-pagination");
  const resourcePages = $("#resource-pages");
  const resourcePrev = $("#resource-prev");
  const resourceNext = $("#resource-next");
  let resourcePage = 0;

  function renderResourcePagination(pageCount) {
    const current = resourcePage + 1;
    resourcePagination.hidden = pageCount <= 1;
    resourcePrev.disabled = current === 1;
    resourceNext.disabled = current >= pageCount;
    resourcePrev.dataset.resourcePage = current - 1;
    resourceNext.dataset.resourcePage = current + 1;

    const first = Math.max(2, Math.min(current - 1, pageCount - 4));
    const last = Math.min(pageCount - 1, Math.max(current + 1, 5));
    const items = [];
    let previous = 0;
    for (let page = 1; page <= pageCount; page++) {
      const visible = pageCount <= 7 || page === 1 || page === pageCount || (first <= page && page <= last);
      if (!visible) continue;
      if (page > previous + 1) items.push('<span class="library-page-gap" aria-hidden="true">…</span>');
      const selected = page === current;
      items.push(`<button class="button ${selected ? "primary" : "secondary"}" type="button"
        data-resource-page="${page}" aria-label="${t`Trang ${page}`}" aria-controls="resource-cards"${selected ? ' aria-current="page"' : ""}>${page}</button>`);
      previous = page;
    }
    resourcePages.innerHTML = items.join("");
  }

  function renderResources() {
    const terms = searchTerms(searchable($("#resource-search").value).trim());
    const index = terms.length ? resourceIndex() : null;
    const track = $("#resource-track").value;
    const kind = $("#resource-kind").value;
    const origin = $("#resource-origin").value;
    const isFeatured = $("#resource-scope").value === "featured";
    const collection = isFeatured ? featuredResources : resources;
    const guideIds = guideSourceIds.get(track);
    const shown = collection.filter(
      (source) =>
        (!track || track === source.track || guideIds?.has(source.id)) &&
        (!kind || kind === source.kind) &&
        (!origin || origin === source.origin) &&
        (!index || matches(terms, index.get(source.id).text)),
    );
    const pageCount = Math.ceil(shown.length / resourcePageSize);
    const start = resourcePage * resourcePageSize;
    const page = shown.slice(start, start + resourcePageSize);
    const end = start + page.length;
    resourceCount.textContent = pageCount > 1
      ? t`Đang xem ${start + 1}–${end} trong ${shown.length} tài liệu`
      : t`${shown.length} tài liệu`;
    renderResourcePagination(pageCount);
    $("#resource-cards").innerHTML = page.length
      ? page
          .map((source) => {
            const needsReview = source.origin === "Cần kiểm tra";
            const label = needsReview ? t("Mở liên kết gốc") : t("Mở tài liệu");
            return `<article class="card">
        <span class="source-tag">${esc(t(source.kind))}</span>
        <h3>${esc(source.name)}</h3><p>${esc(source.note)}</p>
        <div class="card-footer"><a class="button secondary" href="${esc(sourceUrl(source.url))}" target="_blank" rel="noopener noreferrer">${label}</a></div>
      </article>`;
          })
          .join("")
      : html`<div class="empty"><h3>Không tìm thấy tài liệu</h3><p>Thử từ khóa hoặc bộ lọc khác.</p></div>`;
  }

  const dialog = $("#details");
  const detailLabel = $("#detail-label");
  const detailContent = $("#detail-content");
  const detailBack = $("#detail-back");
  const detailHistory = [];
  let detailFromSearch = false;

  function renderDetail(label, content, scrollTop = 0, focusModule) {
    detailLabel.textContent = label;
    detailContent.innerHTML = content;
    detailBack.hidden = !detailHistory.length && !detailFromSearch;
    detailBack.textContent = detailHistory.length ? t("Quay lại chi tiết trước") : t("Về kết quả tìm kiếm");
    if (!dialog.open) dialog.showModal();
    detailContent.scrollTop = scrollTop;
    const heading = detailContent.querySelector("h2");
    heading.tabIndex = -1;
    const previous = focusModule && detailContent.querySelector(`button[data-module="${focusModule}"]`);
    (previous || heading).focus({ preventScroll: true });
  }

  function showDetail(label, content, { fromSearch = false, trigger } = {}) {
    if (dialog.open) {
      detailHistory.push({
        label: detailLabel.textContent,
        content: detailContent.innerHTML,
        scrollTop: detailContent.scrollTop,
        focusModule: trigger?.dataset.module,
      });
    } else {
      detailHistory.length = 0;
      detailFromSearch = fromSearch;
    }
    renderDetail(label, content);
  }

  function prerequisiteLinks(ids, empty) {
    return ids.length
      ? `<div class="detail-links">${ids
          .map(
            (id) =>
              `<button type="button" data-module="${id}">${id} · ${esc(moduleById.get(id).name)}</button>`,
          )
          .join("")}</div>`
      : esc(empty);
  }

  function detailList(fields) {
    return `<dl class="detail-list">${fields
      .map(([term, definition]) => `<div><dt>${term}</dt><dd>${definition}</dd></div>`)
      .join("")}</dl>`;
  }

  function sourceLinks(ids, title = t("Tài liệu học")) {
    return `<div class="detail-resources"><h3>${esc(title)}</h3><ul>${ids
      .map((id) => {
        const source = sourceById.get(id);
        return `<li>${sourceAnchor(source)}. ${esc(source.note)}</li>`;
      })
      .join("")}</ul></div>`;
  }

  function showModule(id, options) {
    const module = moduleById.get(id);
    const track = trackById.get(module.track);
    const fields = [
      [t("Kiến thức tiên quyết"), prerequisiteLinks(module.prereq, t("Có thể bắt đầu ngay."))],
      [t("Kiến thức cần học"), esc(module.skills)],
      [t("Công cụ thực hành"), esc(module.tools)],
      [t("Bài thực hành"), esc(module.practice)],
      [t("Kết quả cần kiểm chứng"), esc(module.result)],
    ];
    showDetail(
      `${module.id} · ${track.name}`,
      html`
      <h2 id="detail-title">${esc(module.name)}</h2>
      <div class="detail-meta"><span class="level ${levels[module.stage]}">${t(module.stage)}</span>
        ${stageIndex.has(module.id) ? html`<span>Nền tảng chung · chặng ${stageIndex.get(module.id) + 1}: ${esc(stages[stageIndex.get(module.id)].title)}</span>` : ""}</div>
      <div class="detail-actions">
        <a class="button secondary" href="so-do/tien-quyet/${module.id}/" data-close-detail>${icon("network")} Xem sơ đồ tiên quyết</a>
        <a class="button secondary" href="chuyen-nganh/${track.id}/" data-close-detail>${icon("book")} Hướng dẫn chuyên ngành</a>
      </div>
      ${detailList(fields)}${sourceLinks(module.refs)}
    `,
      options,
    );
  }

  function projectOutcomes(project) {
    return [
      [t("Sản phẩm cần nộp"), esc(project.deliver)],
      [t("Tiêu chí đánh giá"), esc(project.evals)],
    ];
  }

  function projectSources(project) {
    return (
      (project.examples.length
        ? sourceLinks(project.examples, t("Mã mẫu, notebook và bộ dữ liệu"))
        : "") + sourceLinks(project.refs)
    );
  }

  function renderProjectPage(id) {
    const project = projectById.get(id);
    const track = trackById.get(project.track);
    const plan = projectPlans[id];
    const steps = plan
      ? [
          [t("Chạy bản tối thiểu"), plan.scope],
          [t("So với đối chứng"), plan.baseline],
          [t("Kiểm thử và đo lỗi"), plan.verification],
          [t("Đóng gói kết quả"), plan.deliverables],
        ]
      : [];
    $("#project-view").innerHTML = html`<article>
      <p class="guide-breadcrumb"><a href="du-an/">Dự án</a> / ${id}</p>
      <header class="guide-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <span class="lesson-id">${id} · ${esc(track.name)}</span>
        <h1 id="project-page-title" tabindex="-1">${esc(project.name)}</h1>
        <p>${esc(project.data)}</p>
      </header>
      <div class="guide-layout">
        <section class="guide-body">
          ${
            steps.length
              ? html`<h2>Kế hoạch thực hành</h2><ol class="project-plan">${steps
                  .map(
                    ([title, body]) =>
                      `<li class="guide-step"><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`,
                  )
                  .join("")}</ol>`
              : html`<h2>Đề bài thực hành</h2>${detailList(projectOutcomes(project))}`
          }
          ${projectSources(project)}
        </section>
        <aside class="guide-aside" aria-label="Thông tin dự án">
          <section><h2>Kiến thức tiên quyết</h2>
            ${prerequisiteLinks(project.prereq, t("Có thể bắt đầu ngay."))}
          </section>
          ${plan ? html`<section><h2>Đầu ra và cách đánh giá</h2>${detailList(projectOutcomes(project))}</section>` : ""}
          <a class="button secondary" href="chuyen-nganh/${track.id}/">Xem lộ trình ${esc(track.name)}</a>
        </aside>
      </div>
    </article>`;
  }

  function renderTrends() {
    const featured = trendById.get("harness");
    const flow = mapData.flows.find(({ id }) => id === featured?.flow);
    const preview = flow ? html`<div class="trend-preview">
        <a href="so-do/quy-trinh/${flow.id}/">${icon("network")} Xem sơ đồ quy trình</a>
        <ol>${flow.steps.map(([title]) => `<li>${esc(title)}</li>`).join("")}</ol>
      </div>` : "";
    $("#trends-feature").innerHTML = featured ? html`<section class="trend-feature" aria-labelledby="trend-feature-title">
      <div class="trend-feature-copy">
        <h2 id="trend-feature-title">${esc(featured.name)}</h2>
        <p>${esc(featured.summary)}</p>
        <a class="button trend-feature-button" href="xu-the/${featured.id}/">Đọc bài về harness</a>
      </div>
      ${preview}
    </section>` : "";

    if (!trends.length) {
      $("#trend-cards").innerHTML = html`<div class="empty"><p>Chưa tải được danh sách bài. Hãy tải lại trang.</p></div>`;
      return;
    }

    const categories = {
      agents: t("Agent và đánh giá"),
      safety: t("Agent và đánh giá"),
      sys: t("Mô hình và triển khai"),
      gen: t("Đa phương thức và robotics"),
      robot: t("Đa phương thức và robotics"),
    };
    const groupedTrends = new Map();
    for (const trend of trends) {
      if (trend.id === featured?.id) continue;
      const category = categories[trend.track] ?? trackById.get(trend.track).name;
      if (!groupedTrends.has(category)) groupedTrends.set(category, []);
      groupedTrends.get(category).push(trend);
    }
    $("#trend-cards").innerHTML = [...groupedTrends]
      .map(([name, items]) => {
        const cards = items.map((trend) => {
          const track = trackById.get(trend.track);
          return `<a class="trend-card tone-${track.tone}" href="xu-the/${trend.id}/">
            <span class="card-icon">${icon(track.icon)}</span>
            <h3>${esc(trend.name)}</h3>
            <p>${esc(trend.summary)}</p>
          </a>`;
        }).join("");
        return `<section class="trend-group">
          <h2>${esc(name)}</h2>
          <div class="trend-grid">${cards}</div>
        </section>`;
      })
      .join("");
  }

  function renderTrendPage(id) {
    const trend = trendById.get(id);
    const track = trackById.get(trend.track);
    const flow = mapData.flows.find(({ id }) => id === trend.flow);
    const articlePath = `xu-the/${id}`;
    const chapters = trend.study.map(([title, body, ...points], index) => ({
      title,
      body,
      points,
      anchor: `phan-${index + 1}`,
    }));
    const jumpLinks = [
      ...chapters,
      { title: t("Thực hành"), anchor: "thuc-hanh" },
      { title: t("Học phần liên quan"), anchor: "hoc-phan" },
      { title: t("Tài liệu gốc"), anchor: "tai-lieu" },
    ];
    const heading = (anchor, title) => `<h2 id="${articlePath}/${anchor}" tabindex="-1">${esc(title)}</h2>`;
    const chaptersHtml = chapters
      .map(({ anchor, title, body, points }) => {
        const list = points.length
          ? `<ul class="trend-points">${points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>`
          : "";
        return `<section>${heading(anchor, title)}<p>${esc(body)}</p>${list}</section>`;
      })
      .join("");
    const projectLinks = trend.projects
      .map((id) => `<a class="trend-project-link" href="${projectHref(id)}"><span class="lesson-id">${id}</span> ${esc(projectById.get(id).name)}</a>`)
      .join("");
    const readingList = trend.refs
      .map((id) => {
        const source = sourceById.get(id);
        return `<li>${sourceAnchor(source)}<p>${esc(source.note)}</p></li>`;
      })
      .join("");
    $("#trend-view").innerHTML = html`<article>
      <nav class="trend-breadcrumb" aria-label="Vị trí bài viết">
        <a href="xu-the/">Xu thế AI</a>
        <span aria-hidden="true">/</span>
        <a href="chuyen-nganh/${track.id}/">${esc(track.name)}</a>
      </nav>
      <header class="trend-article-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <h1 id="trend-title" tabindex="-1">${esc(trend.name)}</h1>
        <p>${esc(trend.summary)}</p>
      </header>
      <div class="trend-article-layout">
        <nav class="trend-toc" aria-labelledby="trend-toc-title">
          <h2 id="trend-toc-title">Trong bài</h2>
          <ul>${jumpLinks.map(({ anchor, title }) => `<li><a href="${articlePath}/${anchor}/">${esc(title)}</a></li>`).join("")}</ul>
        </nav>
        <div class="trend-body">
          ${chaptersHtml}
          <section class="trend-practice">
            ${heading("thuc-hanh", t("Thực hành"))}
            <p>${esc(trend.practice)}</p>
            <div class="trend-project-links">${projectLinks}</div>
            ${flow ? html`<a class="trend-flow-link" href="so-do/quy-trinh/${flow.id}/">${icon("network")} Xem sơ đồ quy trình</a>` : ""}
          </section>
          <section class="trend-modules">
            ${heading("hoc-phan", t("Học phần liên quan"))}
            ${prerequisiteLinks(trend.modules)}
          </section>
          <section class="trend-reading">
            ${heading("tai-lieu", t("Tài liệu gốc"))}
            <ul>${readingList}</ul>
          </section>
        </div>
      </div>
    </article>`;
  }

  function showProject(id) {
    const project = projectById.get(id);
    const fields = [
      [t("Kiến thức tiên quyết"), prerequisiteLinks(project.prereq, t("Có thể bắt đầu ngay."))],
      [t("Dữ liệu hoặc môi trường"), esc(project.data)],
      ...projectOutcomes(project),
    ];
    showDetail(
      t`Dự án · ${trackById.get(project.track).name}`,
      html`
      <h2 id="detail-title">${esc(project.name)}</h2>
      <div class="detail-map"><a class="button primary" href="${projectHref(id)}" data-close-detail>Mở trang dự án</a></div>
      ${detailList(fields)}
      ${projectSources(project)}
    `,
    );
  }

  function downloadCsv(filename, columns, rows) {
    const row = (values) =>
      values.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",");
    const file = new Blob(["\uFEFF", [columns, ...rows].map(row).join("\r\n")], {
      type: "text/csv;charset=utf-8",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  function exportCsv() {
    const columns = [
      t("Mã"),
      t("Chuyên ngành"),
      t("Học phần"),
      t("Cấp độ"),
      t("Chặng nền tảng"),
      t("Tiên quyết"),
      t("Kiến thức"),
      t("Công cụ"),
      t("Bài thực hành"),
      t("Kết quả cần kiểm chứng"),
      t("Tài liệu"),
    ];
    const rows = state.shown.map((module) => [
      module.id,
      trackById.get(module.track).name,
      module.name,
      t(module.stage),
      stageIndex.has(module.id)
        ? t`Chặng ${stageIndex.get(module.id) + 1}: ${stages[stageIndex.get(module.id)].title}`
        : "",
      module.prereq.join(", "),
      module.skills,
      module.tools,
      module.practice,
      module.result,
      module.refs.map((id) => sourceUrl(sourceById.get(id).url)).join(" | "),
    ]);
    downloadCsv(
      `lo-trinh-ai${state.path || state.track ? `-${state.path || state.track}` : ""}.csv`,
      columns,
      rows,
    );
  }

  // Lộ trình cá nhân: thứ tự học theo mục tiêu và quan hệ tiên quyết.
  const PLAN_KEY = "lo-trinh-ai:ke-hoach";

  function pathSummary(path) {
    const route = pathModules(path);
    const project = projectById.get(path.project);
    const extra = route.filter((module) => !coreIds.has(module.id));
    return { route, project, extra };
  }

  function pathMeta(path) {
    const { route, project, extra } = pathSummary(path);
    return path.id === "core"
      ? t`${stages.length} chặng · ${route.length} học phần · dự án ${project.id}`
      : t`${extra.length} học phần chuyên sâu sau nền tảng · ${route.length} học phần kèm tiên quyết`;
  }

  function planGoal(id) {
    const path = pathById.get(id);
    if (path) {
      return {
        core: path.id === "core",
        title: t`Chuyên sâu: ${path.name}`,
        about: path.about,
        goals: path.id === "core" ? [] : path.goals,
        project: projectById.get(path.project),
        table: `data-path="${path.id}"`,
      };
    }
    const track = typeof id === "string" && id.startsWith("track:") && trackById.get(id.slice(6));
    if (!track) return undefined;
    const guide = guideById.get(track.id);
    return {
      core: false,
      title: t`Chuyên ngành: ${track.name}`,
      about: guide.outcome,
      goals: modulesByTrack.get(track.id).map((module) => module.id),
      project: projectById.get(guide.project),
      table: `data-guide-table="${track.id}"`,
    };
  }

  function loadPlan() {
    const plan = { goal: "core", scope: "full" };
    try {
      const saved = JSON.parse(localStorage.getItem(PLAN_KEY));
      if (planGoal(saved?.goal)) plan.goal = saved.goal;
      if (saved?.scope === "lean") plan.scope = "lean";
    } catch {
      // Trình duyệt chặn hoặc xóa bộ nhớ cục bộ: dùng lộ trình mặc định.
    }
    return plan;
  }
  const planner = loadPlan();
  let renderedGoal;

  function savePlan() {
    try {
      localStorage.setItem(PLAN_KEY, JSON.stringify(planner));
    } catch {
      // Không lưu được thì vẫn dùng được lựa chọn trong lần mở trang này.
    }
  }

  function planPhases() {
    const goal = planGoal(planner.goal);
    const target = withPrerequisites(goal.goals.concat(goal.project?.prereq ?? []));
    const targetIds = new Set(target.map((module) => module.id));
    const optional = goal.core ? [] : coreRoute.filter((module) => !targetIds.has(module.id));
    const included = goal.core || planner.scope === "full" ? coreIds : targetIds;
    const item = (module) => ({ id: module.id, name: module.name, module });
    const phases = stages.map((stage, index) => ({
      key: `nen-tang-${index + 1}`,
      title: stage.title,
      note: stage.result,
      items: stage.modules.filter((module) => included.has(module.id)).map(item),
    }));
    const extra = target.filter((module) => !coreIds.has(module.id));
    if (extra.length) {
      phases.push({ key: "chuyen-sau", title: goal.title, note: goal.about, items: extra.map(item) });
    }
    if (goal.project) {
      const { project } = goal;
      phases.push({
        key: "du-an",
        title: t`Dự án: ${project.name}`,
        note: project.deliver,
        items: [{ id: project.id, name: project.name, project }],
      });
    }
    return { goal, optional, phases: phases.filter((phase) => phase.items.length) };
  }

  function planButton(item) {
    const attribute = item.project ? `data-project="${item.id}"` : `data-module="${item.id}"`;
    return `<button type="button" class="plan-item-name" ${attribute}><span class="lesson-id">${item.id}</span><span>${esc(item.name)}</span></button>`;
  }

  function planItem(item) {
    const level = item.project ? t("Dự án") : t(item.module.stage);
    return `<li class="plan-item">${planButton(item)}<span class="plan-item-meta">${esc(level)}</span></li>`;
  }

  function renderPlan() {
    const { goal, optional, phases } = planPhases();
    const items = phases.flatMap((phase) => phase.items);
    const moduleCount = items.filter((item) => item.module).length;
    const project = items.find((item) => item.project);
    const stageCount = phases.filter((phase) => phase.key !== "du-an").length;
    const scopeNote = !optional.length
      ? ""
      : planner.scope === "full"
        ? t`${optional.length} học phần nền tảng không nằm trên chuỗi tiên quyết của mục tiêu này. Chọn phạm vi “Chỉ học phần cần cho mục tiêu” nếu muốn bỏ qua chúng.`
        : t`Đã bỏ ${optional.length} học phần nền tảng không nằm trên chuỗi tiên quyết của mục tiêu này.`;

    $("#plan-goal").value = planner.goal;
    $("#plan-scope").value = planner.scope;
    $("#plan-scope-field").hidden = goal.core;

    $("#plan-summary").innerHTML = html`<div class="plan-stats">
        <p><strong>${moduleCount} học phần</strong><span>đã gồm đủ tiên quyết</span></p>
        <p><strong>${stageCount} chặng</strong><span>xếp theo thứ tự tiên quyết</span></p>
        ${project ? html`<p><strong>Dự án ${project.id}</strong><span>${esc(project.name)}</span></p>` : ""}
      </div>
      ${scopeNote ? `<p class="plan-scope-note">${esc(scopeNote)}</p>` : ""}`;

    // Khi đổi mục tiêu, mở chặng đầu và chặng chuyên sâu; nếu không thì giữ các chặng người đọc đang mở.
    const list = $("#plan-phases");
    const goalChanged = renderedGoal !== planner.goal;
    renderedGoal = planner.goal;
    const opened = goalChanged
      ? new Set([phases[0]?.key, "chuyen-sau"])
      : new Set([...list.querySelectorAll("details[open]")].map((details) => details.dataset.phase));
    list.innerHTML = phases
      .map(
        (phase, index) => `<li class="plan-phase">
        <details data-phase="${phase.key}"${opened.has(phase.key) ? " open" : ""}>
          <summary><span class="plan-phase-index" aria-hidden="true">${index + 1}</span>
            <span class="plan-phase-head"><strong>${esc(phase.title)}</strong><span>${phase.key === "du-an" ? t("Dự án cuối") : t`${phase.items.length} học phần`}</span></span></summary>
          <p class="plan-phase-note">${esc(phase.note)}</p>
          <ul class="plan-items">${phase.items.map(planItem).join("")}</ul>
        </details>
      </li>`,
      )
      .join("");

    $("#plan-actions").innerHTML = html`<button type="button" class="button secondary" ${goal.table}>${icon("all")} Tra bảng học phần</button>
      <button type="button" class="button secondary" id="plan-csv">${icon("download")} Tải danh sách CSV</button>`;
  }

  function initPlanner() {
    const trackGoals = tracks.map((track) => ({ id: `track:${track.id}`, name: track.name }));
    $("#plan-goal").innerHTML = html`<optgroup label="Theo hướng học">${optionList(paths, planner.goal)}</optgroup>
      <optgroup label="Theo chuyên ngành">${optionList(trackGoals, planner.goal)}</optgroup>`;
    renderPlan();
  }

  function openPlanner(goalId) {
    if (planGoal(goalId)) {
      planner.goal = goalId;
      savePlan();
    }
    const needsRefresh = roadmapReady;
    navigate("ke-hoach/");
    if (needsRefresh) renderPlan();
    $("#planner-title").focus({ preventScroll: true });
  }

  function exportPlanCsv() {
    const rows = planPhases().phases.flatMap((phase) =>
      phase.items.map((item) => {
        const source = item.project ?? item.module;
        return [
          phase.title,
          item.id,
          item.name,
          item.project ? t("Dự án") : t(item.module.stage),
          trackById.get(source.track).name,
          source.prereq.join(", "),
        ];
      }),
    );
    downloadCsv(
      `lo-trinh-ai-ca-nhan-${planner.goal.replace("track:", "")}.csv`,
      [t("Chặng"), t("Mã"), t("Học phần"), t("Cấp độ"), t("Chuyên ngành"), t("Tiên quyết")],
      rows,
    );
  }

  function renderRouteOverview() {
    const roles = paths.filter((path) => path.id !== "core").length;
    const items = stages.map(
      (stage) =>
        `<li><a href="chuyen-nganh/${stage.tracks[0]}/">${esc(stage.title)}</a><span>${esc(stage.result)}</span></li>`,
    );
    $("#route-overview").innerHTML = html`${items.join("")}<li><a href="huong-hoc/">Chọn hướng chuyên sâu và làm dự án</a><span>${roles} hướng theo vai trò và ${tracks.length} chuyên ngành, mỗi hướng kèm dự án thực hành.</span></li>`;
  }

  // Tìm kiếm toàn trang: chuyên ngành, học phần, dự án và tài liệu.
  const searchDialog = $("#search-dialog");
  const searchInput = $("#global-search");
  const trackIndex = searchIndex(tracks, (track) => `${track.id} ${track.name} ${track.description}`);
  const projectIndex = searchIndex(projects, (project) => [
    project.id,
    project.name,
    trackById.get(project.track).name,
    project.data,
    project.deliver,
    ...Object.values(projectPlans[project.id] ?? {}),
    ...project.examples.map((id) => sourceById.get(id).name),
  ].join(" "));
  const topicList = Object.entries(knowledge).flatMap(([track, topics]) =>
    topics.map((topic, index) => ({
      id: `${track}-kien-thuc-${index + 1}`,
      name: topic.title,
      track,
      anchor: `kien-thuc-${index + 1}`,
      items: topic.items,
    })),
  );
  const topicIndex = searchIndex(topicList,
    (topic) => `${topic.name} ${topic.items.join(" ")} ${trackById.get(topic.track).name}`,
  );
  const trendIndex = searchIndex(trends, (trend) => [trend.name, trend.summary, ...trend.study.flat()].join(" "));
  const searchTypes = [
    { kind: "track", title: t("Chuyên ngành"), items: tracks, index: trackIndex, limit: 5 },
    { kind: "module", title: t("Học phần"), items: modules, index: moduleIndex, limit: 8 },
    { kind: "topic", title: t("Chủ đề"), items: topicList, index: topicIndex, limit: 5 },
    { kind: "project", title: t("Dự án"), items: projects, index: projectIndex, limit: 4 },
    { kind: "trend", title: t("Xu thế AI"), items: trends, index: trendIndex, limit: 4 },
    { kind: "resource", title: t("Tài liệu"), items: resources, index: resourceIndex, limit: 6 },
  ];
  const searchFilters = $("#search-filters");
  const searchStatus = $("#search-status");
  const clearSearch = $("#clear-search");
  const searchResults = $("#global-results");
  searchFilters.innerHTML = [{ kind: "", title: t("Tất cả") }, ...searchTypes]
    .map(({ kind, title }) => `<button type="button" data-search-kind="${kind}" aria-pressed="false">${title}</button>`)
    .join("");
  let visibleResults = 0;
  let activeResult = 0;
  let searchKey = "";
  let searchKind = "";

  function searchGroups() {
    if (!searchKey) return [{ ...searchTypes[0], total: tracks.length }];
    return searchTypes
      .filter(({ kind }) => !searchKind || kind === searchKind)
      .map(({ kind, title, items, index, limit }) => ({
        kind, title, ...rankMatches(items, index(), searchKey, searchKind ? 32 : limit),
      }))
      .filter(({ total }) => total)
      .sort((left, right) => left.score - right.score);
  }

  function searchOption(kind, item, index) {
    const attributes = `id="search-option-${index}" class="search-option" role="option" aria-selected="false" tabindex="-1" data-index="${index}"`;
    const text = (title, detail) =>
      `<span class="search-option-text"><strong>${title}</strong><span>${esc(detail)}</span></span>`;
    const code = (id, name) => `<span class="lesson-id">${id}</span> ${esc(name)}`;
    if (kind === "track") {
      return `<a ${attributes} href="chuyen-nganh/${item.id}/"><span class="search-option-icon tone-${item.tone}">${icon(item.icon)}</span>${text(esc(item.name), item.description)}</a>`;
    }
    if (kind === "trend") {
      const track = trackById.get(item.track);
      return `<a ${attributes} href="xu-the/${item.id}/"><span class="search-option-icon tone-${track.tone}">${icon(track.icon)}</span>${text(esc(item.name), item.summary)}</a>`;
    }
    if (kind === "topic") {
      const track = trackById.get(item.track);
      const hits = item.items.filter((entry) => searchable(entry).includes(searchKey));
      const detail = `${track.name} · ${(hits.length ? hits : item.items).slice(0, 2).join(", ")}`;
      return `<a ${attributes} href="chuyen-nganh/${item.track}/${item.anchor}/"><span class="search-option-icon tone-${track.tone}">${icon("list")}</span>${text(esc(item.name), detail)}</a>`;
    }
    if (kind === "module" || kind === "project") {
      const track = trackById.get(item.track);
      const detail = kind === "module" ? `${track.name} · ${t(item.stage)}` : t`Dự án · ${track.name}`;
      return `<button type="button" ${attributes} data-search-${kind}="${item.id}"><span class="search-option-icon tone-${track.tone}">${icon(kind === "module" ? track.icon : "flask")}</span>${text(code(item.id, item.name), detail)}</button>`;
    }
    return `<a ${attributes} href="${esc(sourceUrl(item.url))}" target="_blank" rel="noopener noreferrer"><span class="search-option-icon">${icon("book")}</span>${text(esc(item.name), `${t(item.kind)} · ${trackById.get(item.track).name}`)}${icon("external")}</a>`;
  }

  function highlightResult() {
    const previous = document.getElementById(searchInput.getAttribute("aria-activedescendant"));
    const active = document.getElementById(`search-option-${activeResult}`);
    if (previous && previous !== active) previous.setAttribute("aria-selected", "false");
    if (active) {
      active.setAttribute("aria-selected", "true");
      searchInput.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    } else {
      searchInput.removeAttribute("aria-activedescendant");
    }
  }

  function renderSearch() {
    searchKey = searchable(searchInput.value).trim();
    if (!searchKey) searchKind = "";
    clearSearch.hidden = !searchInput.value;
    searchFilters.hidden = !searchKey;
    for (const button of searchFilters.children) {
      button.setAttribute("aria-pressed", String(button.dataset.searchKind === searchKind));
    }
    const groups = searchGroups();
    const total = groups.reduce((sum, group) => sum + group.total, 0);
    visibleResults = groups.reduce((sum, group) => sum + group.items.length, 0);
    activeResult = Math.min(activeResult, Math.max(visibleResults - 1, 0));
    searchStatus.hidden = !searchKey || !total;
    searchStatus.textContent = visibleResults < total
      ? t`Hiện ${visibleResults} trong ${total} kết quả`
      : t`${total} kết quả`;
    let index = 0;
    searchResults.innerHTML = groups.length
      ? groups
          .map(
            (group) =>
              `<div class="search-group" role="group" aria-label="${group.title}"><p class="search-group-title" aria-hidden="true">${group.title}</p>${group.items
                .map((item) => searchOption(group.kind, item, index++))
                .join("")}</div>`,
          )
          .join("")
      : `<p class="search-empty" role="status">${searchKind
          ? t("Không có kết quả trong mục này. Chọn “Tất cả” để tìm ở các mục khác.")
          : t("Không tìm thấy kết quả. Thử tìm theo mã như “MA02” hoặc theo tên ngắn như “ROS 2”.")}</p>`;
    searchResults.scrollTop = 0;
    highlightResult();
  }

  function openSearch(resume = false) {
    if (dialog.open) dialog.close();
    if (!searchDialog.open) searchDialog.showModal();
    if (!resume) activeResult = 0;
    renderSearch();
    searchInput.focus();
    if (!resume) searchInput.select();
  }

  function revealActiveNav() {
    const activeTab = mainNav.querySelector('[aria-current="page"]');
    if (!activeTab || mainNav.scrollWidth <= mainNav.clientWidth) return;
    const tab = activeTab.getBoundingClientRect();
    const nav = mainNav.getBoundingClientRect();
    mainNav.scrollLeft += tab.left - nav.left - (nav.width - tab.width) / 2;
  }

  function renderView(view, viewId = "") {
    if (view === state.view && viewId === state.viewId) return;
    state.view = view;
    state.viewId = viewId;
    if (view !== "maps") {
      disconnectChain?.();
      disconnectChain = undefined;
    }
    document.querySelectorAll(".view").forEach((section) => {
      section.hidden = section.id !== `${view}-view`;
    });
    const navView = { guide: "roadmap", project: "projects", trend: "trends" }[view] ?? view;
    for (const tab of mainNav.querySelectorAll("[data-view]")) {
      if (tab.dataset.view === navView) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
    revealActiveNav();
    if (view === "guide") {
      renderGuide(viewId);
      $("#guide-title").focus({ preventScroll: true });
      document.title = t`${trackById.get(viewId).name} | Lộ trình AI`;
    } else if (view === "project") {
      renderProjectPage(viewId);
      $("#project-page-title").focus({ preventScroll: true });
      document.title = t`${projectById.get(viewId).name} | Lộ trình AI`;
    } else if (view === "trend") {
      renderTrendPage(viewId);
      $("#trend-title").focus({ preventScroll: true });
      document.title = t`${trendById.get(viewId).name} | Lộ trình AI`;
    } else if (view === "trends") {
      renderTrends();
      $("#trends-title").focus({ preventScroll: true });
      document.title = t("Xu thế AI | Lộ trình AI");
    } else {
      document.title = t("Lộ trình AI");
    }
    if (view === "roadmap" && !roadmapReady) {
      renderGuideIndex();
      renderRouteOverview();
      initPlanner();
      roadmapReady = true;
    }
    if (view === "table" && !tableReady) renderRows();
    if (view === "paths") renderPaths();
    if (view === "projects") renderProjects();
    if (view === "resources") renderResources();
    window.scrollTo({ top: 0, behavior: "instant" });
    document.dispatchEvent(new Event("roadmap-view-change"));
  }

  // Cuộn tới một phần trong trang hướng dẫn (ví dụ một chủ đề của bản đồ kiến thức) và làm nổi nó.
  function focusGuideAnchor(elementId) {
    const target = elementId && document.getElementById(elementId);
    const previous = $("#guide-view .is-target");
    if (previous !== target) previous?.classList.remove("is-target");
    if (!target) {
      if (previous) $("#guide-title").focus({ preventScroll: true });
      return;
    }
    target.classList.add("is-target");
    if (target.matches(".guide-research")) target.focus({ preventScroll: true });
    if (target.matches(".knowledge-topic")) {
      if (target.hidden) {
        const input = target.closest(".knowledge").querySelector("[data-knowledge-search]");
        input.value = "";
        input.dispatchEvent(new Event("input"));
      }
      const details = fillKnowledgeTopic(state.viewId, target);
      details.open = true;
      details.firstElementChild.focus({ preventScroll: true });
    }
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function navigate(href) {
    const url = new URL(href, siteRoot);
    if (location.href !== url.href) history.pushState(null, "", url);
    readRoute();
  }

  // Liên kết cũ dạng #so-do/... (trước khi dùng đường dẫn tĩnh) được chuyển sang đường dẫn tương ứng.
  const legacyHash = /^(?:lo-trinh|ke-hoach|so-do|huong-hoc|xu-the|du-an|tai-lieu|bang-hoc|chuyen-nganh)(?:\/[\w-]+)*$/;

  function readRoute() {
    const legacy = location.hash.slice(1).replace(/\/$/, "");
    if (legacyHash.test(legacy)) {
      const url = new URL(legacy === "lo-trinh" ? "./" : `${legacy}/`, siteRoot);
      url.search = location.search;
      history.replaceState(null, "", url);
    }
    const route = location.pathname.slice(siteRoot.pathname.length)
      .replace(/(?:^|\/)index\.html$|\/$/g, "");
    if (!english && route === "chuyen-nganh/audio/en") {
      location.replace(new URL("chuyen-nganh/audio/" + location.search, otherLanguageRoot));
      return;
    }
    languageLink.href = new URL((route ? `${route}/` : "") + location.search, otherLanguageRoot);
    if (route === "ke-hoach") {
      renderView("roadmap");
      $("#planner").scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    if (route === "so-do" || route.startsWith("so-do/")) {
      const [, mode, selection, detailMode] = route.split("/");
      renderView("maps");
      renderMap(mode, selection, detailMode);
      return;
    }
    if (route.startsWith("du-an/")) {
      const id = route.slice("du-an/".length).toUpperCase();
      if (projectById.has(id)) {
        if (dialog.open) dialog.close();
        renderView("project", id);
      } else {
        renderView("projects");
      }
      return;
    }
    if (route.startsWith("xu-the/")) {
      const [, id] = route.split("/");
      if (!trendById.has(id)) {
        renderView("trends");
        return;
      }
      renderView("trend", id);
      const heading = document.getElementById(route);
      for (const link of $(".trend-toc").querySelectorAll("a")) {
        if (link.pathname === location.pathname) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
      heading?.focus({ preventScroll: true });
      heading?.scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    if (route.startsWith("chuyen-nganh/")) {
      const [guideId, anchor] = route.slice("chuyen-nganh/".length).split("/");
      if (guideById.has(guideId)) {
        renderView("guide", guideId);
        focusGuideAnchor(anchor && `${guideId}-${anchor}`);
        return;
      }
    }
    const view = Object.keys(headers).find((id) => headers[id] === route);
    renderView(view || "roadmap");
  }

  initIcons();
  configureDropdown(
    $("#project-track"),
    tracks
      .filter((track) => projects.some((project) => project.track === track.id))
      .map((track) => [track.id, track.name]),
  );
  configureDropdown(
    $("#resource-track"),
    tracks.map((track) => [track.id, track.name]),
  );
  configureDropdown(
    $("#resource-kind"),
    [...new Set(resources.map((source) => source.kind))]
      .map((kind) => [kind, t(kind)])
      .sort(([, left], [, right]) => left.localeCompare(right, english ? "en" : "vi")),
  );
  new ResizeObserver(revealActiveNav).observe(mainNav);
  readRoute();

  // Dùng phông hệ thống khi chờ stylesheet của phông dự phòng.
  const fallbackFont = $("#fallback-font");
  if (fallbackFont.sheet) fallbackFont.media = "all";
  else fallbackFont.addEventListener("load", () => { fallbackFont.media = "all"; }, { once: true });

  // popstate cũng chạy khi chỉ đổi phần #, nên không cần nghe thêm hashchange.
  window.addEventListener("popstate", readRoute);
  $("#close-detail").addEventListener("click", () => dialog.close());
  detailBack.addEventListener("click", () => {
    const previous = detailHistory.pop();
    if (previous) renderDetail(previous.label, previous.content, previous.scrollTop, previous.focusModule);
    else if (detailFromSearch) openSearch(true);
  });
  // Bấm vào vùng nền tối để đóng hộp thoại. Nội dung phủ kín hộp nên chỉ cú bấm trên ::backdrop có target là dialog.
  // Bắt đầu nhấn trong hộp rồi thả ra ngoài (ví dụ khi bôi đen chữ) thì không đóng.
  function closeOnBackdrop(element) {
    let pressedBackdrop = false;
    element.addEventListener("pointerdown", (event) => {
      pressedBackdrop = event.target === element;
    });
    element.addEventListener("click", (event) => {
      if (pressedBackdrop && event.target === element) element.close();
      pressedBackdrop = false;
    });
  }
  closeOnBackdrop(dialog);
  closeOnBackdrop(searchDialog);

  if (/Mac|iPhone|iPad/.test(navigator.platform)) $("#search-shortcut").textContent = "⌘ K";
  $("#open-search").addEventListener("click", () => openSearch());
  $("#close-search").addEventListener("click", () => searchDialog.close());
  clearSearch.addEventListener("click", () => {
    searchInput.value = "";
    activeResult = 0;
    renderSearch();
    searchInput.focus();
  });
  searchFilters.addEventListener("click", (event) => {
    const filter = event.target.closest("[data-search-kind]");
    if (!filter || searchKind === filter.dataset.searchKind) return;
    searchKind = filter.dataset.searchKind;
    activeResult = 0;
    renderSearch();
  });
  searchDialog.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") return;
    event.preventDefault();
    searchDialog.close();
  });
  searchInput.addEventListener("input", () => {
    activeResult = 0;
    renderSearch();
  });
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!visibleResults) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      activeResult = (activeResult + step + visibleResults) % visibleResults;
      highlightResult();
    } else if (event.key === "Enter") {
      event.preventDefault();
      searchResults.querySelector('[aria-selected="true"]')?.click();
    }
  });
  searchResults.addEventListener("pointermove", (event) => {
    const option = event.target.closest(".search-option");
    if (option && Number(option.dataset.index) !== activeResult) {
      activeResult = Number(option.dataset.index);
      highlightResult();
    }
  });
  searchResults.addEventListener("click", (event) => {
    const option = event.target.closest(".search-option");
    if (!option) return;
    activeResult = Number(option.dataset.index);
    searchDialog.close();
    if (option.dataset.searchModule) showModule(option.dataset.searchModule, { fromSearch: true });
    if (option.dataset.searchProject) navigate(projectHref(option.dataset.searchProject));
  });

  const toTop = $("#to-top");
  const footerToTop = $("#footer-to-top");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let footerVisible = false;
  const updateToTop = () => {
    toTop.hidden = footerVisible || window.scrollY < 600;
  };
  const footerObserver = new IntersectionObserver(([entry]) => {
    footerVisible = entry.isIntersecting;
    updateToTop();
  });
  footerObserver.observe($(".footer"));
  window.addEventListener("scroll", updateToTop, { passive: true });
  updateToTop();
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "instant" : "smooth" });
    $(".topbar .brand").focus({ preventScroll: true });
  };
  toTop.addEventListener("click", scrollToTop);
  footerToTop?.addEventListener("click", scrollToTop);
  $("#export-csv").addEventListener("click", exportCsv);
  $("#clear-filters").addEventListener("click", () => {
    resetFilters();
    renderRows(true);
    $("#module-search").focus();
  });

  for (const [selector, key] of [
    ["#module-search", "query"],
    ["#stage-filter", "stage"],
  ]) {
    $(selector).addEventListener("input", (event) => {
      state[key] = event.target.value;
      renderRows(true);
    });
  }

  $("#project-track").addEventListener("change", renderProjects);
  $("#project-contents").addEventListener("change", renderProjects);
  $("#project-search").addEventListener("input", renderProjects);
  $("#resource-origin").addEventListener("input", () => {
    if ($("#resource-origin").value === "Cần kiểm tra") $("#resource-scope").value = "all";
  });
  for (const selector of [
    "#resource-scope",
    "#resource-search",
    "#resource-track",
    "#resource-origin",
    "#resource-kind",
  ]) {
    $(selector).addEventListener("input", () => {
      resourcePage = 0;
      renderResources();
    });
  }
  resourcePagination.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-resource-page]");
    if (!button || button.disabled) return;
    const page = Number(button.dataset.resourcePage) - 1;
    if (page === resourcePage) return;
    resourcePage = page;
    renderResources();
    resourceCount.focus({ preventScroll: true });
    resourceCount.scrollIntoView({ block: "start", behavior: "instant" });
  });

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

  $("#planner").addEventListener("change", (event) => {
    const { id, value } = event.target;
    if (id === "plan-goal") planner.goal = value;
    else if (id === "plan-scope") planner.scope = value;
    else return;
    savePlan();
    renderPlan();
  });

  $("#planner").addEventListener("click", (event) => {
    if (event.target.closest("#plan-csv")) exportPlanCsv();
  });

  document.addEventListener("click", (event) => {
    const link = event.target.closest("a[href]");
    if (link === languageLink) return;
    if (link && !event.defaultPrevented && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
      if (link.getAttribute("href") === "#main") {
        event.preventDefault();
        $("#main").focus({ preventScroll: true });
        window.scrollTo({ top: 0, behavior: "instant" });
        return;
      }
      const url = new URL(link.href);
      if (!link.target && !link.hasAttribute("download") && !url.hash && url.origin === siteRoot.origin && url.pathname.startsWith(siteRoot.pathname)) {
        event.preventDefault();
        if (link.hasAttribute("data-close-detail")) dialog.close();
        navigate(url);
        return;
      }
    }
    const trigger = event.target.closest(
      "button[data-module],button[data-project],button[data-path],button[data-track],button[data-guide-table],button[data-plan-goal]",
    );
    if (!trigger) return;
    const { module, project, path, track, guideTable, planGoal: planTarget } = trigger.dataset;
    if (planTarget) openPlanner(planTarget);
    if (module) showModule(module, { trigger });
    if (project) showProject(project);
    if (path) showTable({ path });
    if (guideTable) showTable({ track: guideTable });
    if (track !== undefined) {
      state.track = track;
      state.path = "";
      renderRows(true);
    }
  });

  document.addEventListener("keydown", (event) => {
    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
      event.preventDefault();
      if (searchDialog.open) searchDialog.close();
      else openSearch();
      return;
    }
    const interactive = event.target.closest("input,select,textarea,[contenteditable]");
    if (event.key !== "/" || interactive || dialog.open || searchDialog.open) return;
    event.preventDefault();
    if (state.view === "table") $("#module-search").focus();
    else openSearch();
  });
})();
