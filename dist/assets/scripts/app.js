"use strict";

(() => {
  const { tracks, modules, resources, projects, paths } = window.ROADMAP;
  const { groups, guides } = window.AI_GUIDES;
  const mapData = window.AI_MAPS;
  const knowledge = window.AI_KNOWLEDGE;
  const dependencyGraph = window.AI_DEPENDENCY_GRAPH;
  let disconnectGraph;
  const $ = (selector) => document.querySelector(selector);
  const trackById = new Map(tracks.map((track) => [track.id, track]));
  const moduleById = new Map(modules.map((module) => [module.id, module]));
  const dependentsById = new Map(modules.map((module) => [module.id, []]));
  for (const module of modules) {
    for (const prerequisite of module.prereq) dependentsById.get(prerequisite).push(module);
  }
  const sourceById = new Map(resources.map((source) => [source.id, source]));
  const projectById = new Map(projects.map((project) => [project.id, project]));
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
  const featuredIds = new Set([...guideSourceIds.values()].flatMap((ids) => [...ids]));
  const featuredResources = [...featuredIds].map((id) => sourceById.get(id));
  const headers = {
    roadmap: "lo-trinh",
    maps: "so-do",
    paths: "huong-hoc",
    projects: "du-an",
    resources: "tai-lieu",
    table: "bang-hoc",
  };
  const levels = { "Nền tảng": "foundation", "Trung cấp": "intermediate", "Nâng cao": "advanced" };
  const iconPaths = window.AI_ICONS;
  const state ={ view: null, guideId: "", track: "", path: "", query: "", stage: "", shown: [] };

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

  function matches(query, index) {
    return searchable(query)
      .trim()
      .split(/\s+/)
      .every((term) => index.includes(term));
  }

  // Thứ hạng kết quả: trùng mã, tên bắt đầu bằng từ khóa, khớp đầu một từ trong tên,
  // khớp đầu một từ trong nội dung, cuối cùng là chỉ khớp chuỗi con (ví dụ "rag" trong "coverage").
  function relevance(key, item, index) {
    const name = searchable(item.name);
    if (key === normalized(item.id)) return 0;
    if (name.startsWith(key)) return 1;
    if (` ${name}`.includes(` ${key}`)) return 2;
    if (` ${index}`.includes(` ${key}`)) return 3;
    return 4;
  }

  const moduleIndex = new Map(
    modules.map((module) => [
      module.id,
      searchable(
        [
          module.id,
          module.name,
          trackById.get(module.track).name,
          module.skills,
          module.tools,
          module.practice,
          ...module.refs.map((id) => sourceById.get(id).name),
        ].join(" "),
      ),
    ]),
  );
  const resourceIndex = new Map(
    resources.map((source) => [
      source.id,
      searchable(
        [source.name, source.note, source.kind, source.url, trackById.get(source.track).name].join(
          " ",
        ),
      ),
    ]),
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
      { id: "", name: "Tất cả học phần", icon: "all", tone: "blue", count: modules.length },
      ...tracks.map((track) => ({
        ...track,
        count: modules.filter((module) => module.track === track.id).length,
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

  function renderRows(resetScroll = false) {
    const path = pathById.get(state.path);
    const available = path ? pathModules(path) : modules;
    state.shown = available.filter(
      (module) =>
        (!state.track || module.track === state.track) &&
        (!state.stage || module.stage === state.stage) &&
        matches(state.query, moduleIndex.get(module.id)),
    );
    $("#module-rows").innerHTML = state.shown
      .map((module) => {
        const stage = stageIndex.get(module.id);
        const subtitle = [
          path?.id === "core" && stage !== undefined
            ? `Chặng ${stage + 1}: ${stages[stage].title}`
            : trackById.get(module.track).name,
          module.skills,
        ].join(" · ");
        return `<tr>
        <td><button class="lesson-title" type="button" data-module="${module.id}"><span class="lesson-id">${module.id}</span><span>${esc(module.name)}</span></button>
          <div class="lesson-sub">${esc(subtitle)}</div></td>
        <td><span class="level ${levels[module.stage]}">${module.stage}</span></td>
        <td class="prereq-ids">${module.prereq.length ? module.prereq.join(", ") : "—"}</td>
      </tr>`;
      })
      .join("");

    const activeTags = [path?.name, state.track && trackById.get(state.track).name].filter(Boolean);
    const countText = `${state.shown.length} học phần`;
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
    if (location.hash !== "#bang-hoc") location.hash = "bang-hoc";
    renderView("table");
    renderRows(true);
    $("#table-title").focus();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function sourceAnchor(source) {
    return `<a href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`;
  }

  function mapTrack(id, relation = "") {
    const track = trackById.get(id);
    const labels = { goal: "Nhánh có mốc học", planned: "Có trong tuyến" };
    return `<a class="branch-link tone-${track.tone}" ${relation ? `data-relation="${relation}"` : ""} href="#chuyen-nganh/${id}">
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
    const roleOptions = [{ id: "", name: "Tất cả chuyên ngành" }, ...paths];
    return `<section class="map-panel" aria-labelledby="branch-title">
      <header class="map-heading branch-heading">
        <div><h2 id="branch-title">Từ nền tảng đến chuyên ngành</h2>
          <p>Chọn một mục tiêu để làm nổi các nhánh có học phần trong tuyến. Mở từng nhánh để xem hướng dẫn học.</p></div>
        <label class="map-role-field">Mục tiêu học
          <span class="select-field"><select id="map-role">${optionList(roleOptions, path?.id || "")}</select></span>
        </label>
      </header>
      ${path ? routeSummary(path, route, goals) : ""}
      <div class="branch-foundations">
        <h3>Kiến thức nền</h3>
        <div class="foundation-strip">${mapData.foundations.map(branch).join("")}</div>
      </div>
      <div class="branch-tree">${mapData.branches
        .map(
          ([title, ids]) =>
            `<section class="branch-column"><h3>${esc(title)}</h3>${ids.split(" ").map(branch).join("")}</section>`,
        )
        .join("")}
      </div>
    </section>`;
  }

  function routeSummary(path, route, goals) {
    const { project, extra } = pathSummary(path);
    const shared = route.length - extra.length;
    return `<section class="role-summary" aria-labelledby="role-summary-title">
      <header><div><h3 id="role-summary-title">${esc(path.name)}</h3><p>${esc(path.about)}</p></div>
        <div class="route-hours"><strong>${route.length} học phần trong tuyến</strong>
          <span>${shared} học phần thuộc nền tảng chung${extra.length ? ` · ${extra.length} học phần chuyên sâu` : ""}</span>
          <span>Dự án gợi ý: ${esc(project.name)}</span></div>
      </header>
      <ol class="role-milestones" aria-label="Mốc học phần">
        ${goals.map((module) => `<li><a class="goal-module" href="#so-do/tien-quyet/${module.id}/chuoi"><span class="lesson-id">${module.id}</span>${esc(module.name)}</a></li>`).join("")}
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
    return `<li><a class="dependency-link tone-${track.tone}" href="#so-do/tien-quyet/${module.id}">
      <span class="lesson-id">${module.id} · ${esc(track.name)}</span>
      <strong>${esc(module.name)}</strong></a></li>`;
  }

  function mapDependencies(selection, mode) {
    const current = moduleById.get(selection) ?? moduleById.get("RA02");
    const track = trackById.get(current.track);
    const prerequisites = current.prereq.map((id) => moduleById.get(id));
    const dependents = dependentsById.get(current.id);
    const sequence = withPrerequisites(current.prereq);
    const options = modules.filter((module) => module.track === track.id);
    return `<section class="map-panel dependency-panel" aria-labelledby="dependency-title">
      <header class="map-heading"><h2 id="dependency-title">Tiên quyết và các học phần liên quan</h2>
        <p>Chọn một học phần để xem kiến thức cần học trước và các học phần dùng trực tiếp kiến thức này.</p></header>
      <div class="map-search">
        <label for="map-search">Tìm học phần theo mã, tên hoặc kỹ năng</label>
        <span class="search-field">${icon("search")}<input id="map-search" type="search" placeholder="Ví dụ RAG, camera, ROS 2…" autocomplete="off" /></span>
        <div id="map-search-results" hidden><p id="map-search-count" role="status"></p><ul id="map-search-links"></ul></div>
      </div>
      <div class="map-selectors">
        <label>Chuyên ngành<span class="select-field"><select id="map-track">${optionList(tracks, track.id)}</select></span></label>
        <label>Học phần<span class="select-field"><select id="map-module">${optionList(options, current.id)}</select></span></label>
      </div>
      <div class="dependency-grid">
        <section class="dependency-column"><h3>Học trước</h3>${
          prerequisites.length
            ? `<ul>${prerequisites.map(mapModuleLink).join("")}</ul>`
            : "<p>Có thể bắt đầu từ học phần này.</p>"
        }</section>
        <section class="dependency-current tone-${track.tone}">
          <span class="lesson-id">${current.id} · ${esc(track.name)}</span>
          <h3 id="dependency-current-title" tabindex="-1">${esc(current.name)}</h3>
          <p>${esc(current.skills)}</p>
          <button class="button primary" type="button" data-module="${current.id}">Đọc học phần</button>
        </section>
        <section class="dependency-column"><h3>Có thể học tiếp</h3>${
          dependents.length
            ? `<ul>${dependents.map(mapModuleLink).join("")}</ul>`
            : `<a href="#chuyen-nganh/${track.id}">Đọc các chặng của ${esc(track.name)}</a>`
        }</section>
      </div>
      ${sequence.length ? prerequisiteChart(sequence, current, mode === "chuoi") : ""}
    </section>`;
  }

  function prerequisiteChart(sequence, current, expanded) {
    const ranks = dependencyGraph.ranks([...sequence, current]);
    return `<details class="prerequisite-chain" ${expanded ? "open" : ""}>
      <summary>Chuỗi từ nền tảng · ${sequence.length} học phần tiên quyết</summary>
      <p class="graph-caption">Sơ đồ có ${ranks.length} tầng. Mũi tên chỉ quan hệ tiên quyết trực tiếp. Các học phần cùng tầng có thể học song song. Rê chuột hoặc dùng phím Tab để làm nổi liên kết.</p>
      <div class="graph-jumps" aria-label="Di chuyển trong sơ đồ">
        <button class="button secondary" type="button" data-graph-jump="start">Về đầu chuỗi</button>
        <button class="button secondary" type="button" data-graph-jump="goal">Đến học phần đích</button>
      </div>
      <div class="graph-viewport" tabindex="0" role="region" aria-label="Chuỗi tiên quyết của ${esc(current.name)}">
        <div class="graph-content" data-dependency-graph>
          <canvas aria-hidden="true"></canvas>
          <ol class="graph-ranks">${ranks
            .map(
              (rank, index) => `
            <li class="graph-rank"><h4>${index === 0 ? "Bắt đầu" : index === ranks.length - 1 ? "Học phần đích" : `Tầng ${index + 1}`}</h4>
              <ul>${rank.map((module) => graphNode(module, current)).join("")}</ul>
            </li>`,
            )
            .join("")}</ol>
        </div>
      </div>
    </details>`;
  }

  function graphNode(module, current) {
    const track = trackById.get(module.track);
    const goal = current.id === module.id;
    const data = `data-graph-node="${module.id}" data-prerequisites="${module.prereq.join(" ")}"`;
    const content = `<span class="lesson-id">${module.id} · ${esc(track.name)}</span>
      <strong>${esc(module.name)}</strong>
      <span class="graph-prerequisites">${module.prereq.length ? `Học sau ${module.prereq.join(", ")}` : "Có thể học ngay"}</span>`;
    return goal
      ? `<li><button class="dependency-link graph-node graph-goal tone-${track.tone}" ${data} data-module="${module.id}" type="button">${content}</button></li>`
      : `<li><a class="dependency-link graph-node tone-${track.tone}" ${data} href="#so-do/tien-quyet/${module.id}/chuoi">${content}</a></li>`;
  }

  function renderMapMatches(query) {
    const box = $("#map-search-results");
    const key = searchable(query).trim();
    box.hidden = !key;
    if (!key) return;
    const results = modules
      .filter((module) => matches(key, moduleIndex.get(module.id)))
      .map((module) => ({ module, priority: relevance(key, module, moduleIndex.get(module.id)) }))
      .sort((left, right) => left.priority - right.priority);
    $("#map-search-count").textContent =
      results.length > 8
        ? `Hiện 8 trong ${results.length} học phần. Nhập thêm từ khóa để thu hẹp.`
        : results.length
          ? `${results.length} học phần`
          : "Không tìm thấy học phần.";
    $("#map-search-links").innerHTML = results
      .slice(0, 8)
      .map(
        ({ module }) =>
          `<li><a class="map-search-match" href="#so-do/tien-quyet/${module.id}"><span class="lesson-id">${module.id}</span> ${esc(module.name)}</a></li>`,
      )
      .join("");
  }

  function mapStages() {
    return `<section class="map-panel" aria-labelledby="stages-title">
      <header class="map-heading"><h2 id="stages-title">Các chặng nền tảng chung</h2>
        <p>${coreRoute.length} học phần dùng chung cho mọi hướng, xếp theo thứ tự tiên quyết. Mở <a href="#ke-hoach">Lộ trình của bạn</a> để chọn hướng chuyên sâu.</p></header>
      <ol class="map-timeline" style="--stages: ${stages.length}">${stages
        .map(
          (stage, index) => `<li class="timeline-phase">
          <div class="timeline-marker">${index + 1}</div>
          <div class="timeline-card"><p class="phase-time">Chặng ${index + 1} · ${stage.modules.length} học phần</p>
            <h3>${esc(stage.title)}</h3><p>${esc(stage.result)}</p>
            <ul>${stage.modules
              .map(
                (module) =>
                  `<li><button type="button" data-module="${module.id}"><span class="lesson-id">${module.id}</span>${esc(module.name)}</button></li>`,
              )
              .join("")}</ul>
            <div class="phase-tracks">${stage.tracks.map((id) => mapTrack(id)).join("")}</div>
          </div>
        </li>`,
        )
        .join("")}</ol>
      <button type="button" class="button secondary" data-path="core">${icon("all")} Mở bảng học phần nền tảng</button>
    </section>`;
  }

  function mapWorkflow(selection) {
    const current = mapData.flows.find((flow) => flow.id === selection) ?? mapData.flows[0];
    return `<section class="map-panel" aria-labelledby="workflow-title">
      <header class="map-heading"><h2 id="workflow-title">Từ kế hoạch đến dự án chạy được</h2>
        <p>Các bước dưới đây mô tả thứ tự triển khai của dự án. Mỗi bước dẫn đến học phần cần tra cứu.</p></header>
      <div class="map-selectors"><label>Chọn quy trình
        <span class="select-field"><select id="map-flow">${optionList(
          mapData.flows.map((flow) => ({ id: flow.id, name: flow.title })),
          current.id,
        )}</select></span>
      </label></div>
      <div class="flow-intro"><h3>${esc(current.title)}</h3><p>${esc(current.about)}</p></div>
      <ol class="project-flow">${current.steps
        .map(
          ([title, id, description]) =>
            `<li class="flow-step"><h4>${esc(title)}</h4><p>${esc(description)}</p>
          <button type="button" data-module="${id}">${id} · ${esc(moduleById.get(id).name)}</button></li>`,
        )
        .join("")}</ol>
      <div class="flow-actions">
        <button type="button" class="button secondary" data-project="${current.project}">${icon("flask")} Xem đề bài</button>
        <a class="button secondary" href="#chuyen-nganh/${current.track}">Đọc hướng dẫn chuyên ngành</a>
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
    const focused = active?.id;
    const fromModule = active?.closest(".dependency-link, .map-search-match, .goal-module");
    disconnectGraph?.();
    const panel = $("#map-content");
    panel.innerHTML = mapPanels.get(current)(selection, detailMode);
    const graph = panel.querySelector("[data-dependency-graph]");
    disconnectGraph = graph ? dependencyGraph.connect(graph) : undefined;
    document.querySelectorAll("[data-map-mode]").forEach((tab) => {
      if (tab.dataset.mapMode === current) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    });
    if (focused && ["map-role", "map-track", "map-module", "map-flow"].includes(focused)) {
      document.getElementById(focused)?.focus({ preventScroll: true });
    } else if (fromModule && current === "tien-quyet") {
      const title = $("#dependency-current-title");
      title.focus({ preventScroll: true });
      title.scrollIntoView({ block: "nearest", behavior: "instant" });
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
            const count = modules.filter((module) => module.track === id).length;
            return `<a class="guide-card" href="#chuyen-nganh/${id}">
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
    $("#guide-view").innerHTML = `
      <p class="guide-breadcrumb"><a href="#lo-trinh">Lộ trình</a> / ${esc(track.name)}</p>
      <article>
        <header class="guide-header">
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
            ${knowledgeSection(id)}
          </section>
          <aside class="guide-aside">
            <section><h2>Sản phẩm thực hành</h2><p>${esc(guide.outcome)}</p>${
              project
                ? `<button class="button secondary" data-project="${project.id}" type="button">Xem đề bài dự án</button>`
                : ""
            }</section>
            <section><h2>Điểm cần kiểm chứng</h2><p>${esc(guide.check)}</p></section>
            <section><h2>Học tiếp</h2><ul class="related-links">${guide.related
              .map(
                (related) =>
                  `<li><a href="#chuyen-nganh/${related}">${esc(trackById.get(related).name)}</a></li>`,
              )
              .join("")}</ul></section>
            <a class="button secondary" href="#chuyen-nganh/${id}/kien-thuc">${icon("list")} Bản đồ kiến thức</a>
            <a class="button secondary" href="#so-do/tien-quyet/${guide.steps[0].modules[0]}">${icon("network")} Sơ đồ tiên quyết</a>
            <button class="button secondary" type="button" data-guide-table="${id}">${icon("all")} Tra bảng học phần</button>
          </aside>
        </div>
      </article>`;
  }

  // Bản đồ kiến thức: chủ đề → các mục cần nắm, kèm học phần liên quan.
  function knowledgeSection(id) {
    const topics = knowledge[id] ?? [];
    if (!topics.length) return "";
    const itemCount = topics.reduce((sum, topic) => sum + topic.items.length, 0);
    return `<section class="knowledge" id="${id}-kien-thuc" aria-labelledby="${id}-kien-thuc-title">
      <h2 id="${id}-kien-thuc-title">Bản đồ kiến thức</h2>
      <p class="knowledge-intro">${topics.length} chủ đề với ${itemCount} mục kiến thức cần nắm. Học phần liên quan nằm dưới mỗi chủ đề.</p>
      <ol class="knowledge-topics">${topics
        .map(
          (topic, index) => `<li class="knowledge-topic" id="${id}-kien-thuc-${index + 1}">
          <h3>${esc(topic.title)}</h3>
          <ul class="knowledge-items">${topic.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          ${prerequisiteLinks(topic.modules, "")}
        </li>`,
        )
        .join("")}</ol>
    </section>`;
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
        return `<article class="card">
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

  function renderProjects() {
    const filter = $("#project-track").value;
    const shown = projects.filter((project) => !filter || project.track === filter);
    $("#project-result-count").textContent = `${shown.length} dự án`;
    $("#project-cards").innerHTML = shown
      .map((project) => {
        const track = trackById.get(project.track);
        return `<article class="card">
        <div class="card-icon tone-${track.tone}">${icon(track.icon)}</div>
        <div class="card-meta">${esc(track.name)} · ${withPrerequisites(project.prereq).length} học phần kèm tiên quyết</div>
        <h3>${esc(project.name)}</h3><p>${esc(project.deliver)}</p>
        <div class="card-footer"><button class="button secondary" type="button" data-project="${project.id}">Xem đề bài</button></div>
      </article>`;
      })
      .join("");
  }

  function renderResources() {
    const query = $("#resource-search").value;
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
        matches(query, resourceIndex.get(source.id)),
    );
    $("#resource-count").textContent = `${shown.length} tài liệu`;
    $("#resource-cards").innerHTML = shown.length
      ? shown
          .map((source) => {
            const label = source.origin === "Cần kiểm tra" ? "Mở liên kết gốc" : "Mở tài liệu";
            return `<article class="card">
        <div class="source-tags"><span class="source-tag">${esc(source.kind)}</span><span class="source-tag ${source.origin === "Cần kiểm tra" ? "check" : ""}">${esc(source.origin)}</span></div>
        <h3>${esc(source.name)}</h3><p>${esc(source.note)}</p>
        <div class="card-footer"><a class="button secondary" href="${esc(source.url)}" target="_blank" rel="noopener noreferrer">${label}</a></div>
      </article>`;
          })
          .join("")
      : '<div class="empty"><h3>Không tìm thấy tài liệu</h3><p>Thử từ khóa hoặc bộ lọc khác.</p></div>';
  }

  const dialog = $("#details");
  function showDetail(label, content) {
    $("#detail-label").textContent = label;
    $("#detail-content").innerHTML = content;
    if (!dialog.open) dialog.showModal();
    $("#detail-content").scrollTop = 0;
    $("#close-detail").focus();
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

  function sourceLinks(ids) {
    return `<div class="detail-resources"><h3>Tài liệu học</h3><ul>${ids
      .map((id) => {
        const source = sourceById.get(id);
        return `<li>${sourceAnchor(source)}. ${esc(source.note)}</li>`;
      })
      .join("")}</ul></div>`;
  }

  function showModule(id) {
    const module = moduleById.get(id);
    const fields = [
      ["Kiến thức tiên quyết", prerequisiteLinks(module.prereq, "Có thể bắt đầu ngay.")],
      ["Kiến thức cần học", esc(module.skills)],
      ["Công cụ thực hành", esc(module.tools)],
      ["Bài thực hành", esc(module.practice)],
      ["Kết quả cần kiểm chứng", esc(module.result)],
    ];
    showDetail(
      `${module.id} · ${trackById.get(module.track).name}`,
      `
      <h2 id="detail-title">${esc(module.name)}</h2>
      <div class="detail-meta"><span class="level ${levels[module.stage]}">${module.stage}</span>
        ${stageIndex.has(module.id) ? `<span>Nền tảng chung · chặng ${stageIndex.get(module.id) + 1}: ${esc(stages[stageIndex.get(module.id)].title)}</span>` : ""}</div>
      ${detailList(fields)}${sourceLinks(module.refs)}
      <div class="detail-map"><a class="button secondary" href="#so-do/tien-quyet/${module.id}" data-close-detail>${icon("network")} Xem sơ đồ tiên quyết</a></div>
    `,
    );
  }

  function showProject(id) {
    const project = projectById.get(id);
    const fields = [
      ["Kiến thức tiên quyết", prerequisiteLinks(project.prereq, "Có thể bắt đầu ngay.")],
      ["Dữ liệu hoặc môi trường", esc(project.data)],
      ["Sản phẩm cần nộp", esc(project.deliver)],
      ["Tiêu chí đánh giá", esc(project.evals)],
    ];
    showDetail(
      `Dự án · ${trackById.get(project.track).name}`,
      `
      <h2 id="detail-title">${esc(project.name)}</h2>
      ${detailList(fields)}${sourceLinks(project.refs)}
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
      "Mã",
      "Chuyên ngành",
      "Học phần",
      "Cấp độ",
      "Chặng nền tảng",
      "Tiên quyết",
      "Kiến thức",
      "Công cụ",
      "Bài thực hành",
      "Kết quả cần kiểm chứng",
      "Tài liệu",
    ];
    const rows = state.shown.map((module) => [
      module.id,
      trackById.get(module.track).name,
      module.name,
      module.stage,
      stageIndex.has(module.id)
        ? `Chặng ${stageIndex.get(module.id) + 1}: ${stages[stageIndex.get(module.id)].title}`
        : "",
      module.prereq.join(", "),
      module.skills,
      module.tools,
      module.practice,
      module.result,
      module.refs.map((id) => sourceById.get(id).url).join(" | "),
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
      ? `${stages.length} chặng · ${route.length} học phần · dự án ${project.id}`
      : `${extra.length} học phần chuyên sâu sau nền tảng · ${route.length} học phần kèm tiên quyết`;
  }

  function planGoal(id) {
    const path = pathById.get(id);
    if (path) {
      return {
        core: path.id === "core",
        title: `Chuyên sâu: ${path.name}`,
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
      title: `Chuyên ngành: ${track.name}`,
      about: guide.outcome,
      goals: modules.filter((module) => module.track === track.id).map((module) => module.id),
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
        title: `Dự án: ${project.name}`,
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
    const level = item.project ? "Dự án" : item.module.stage;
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
        ? `${optional.length} học phần nền tảng không nằm trên chuỗi tiên quyết của mục tiêu này. Chọn phạm vi “Chỉ học phần cần cho mục tiêu” nếu muốn bỏ qua chúng.`
        : `Đã bỏ ${optional.length} học phần nền tảng không nằm trên chuỗi tiên quyết của mục tiêu này.`;

    $("#plan-goal").value = planner.goal;
    $("#plan-scope").value = planner.scope;
    $("#plan-scope-field").hidden = goal.core;

    $("#plan-summary").innerHTML = `<div class="plan-stats">
        <p><strong>${moduleCount} học phần</strong><span>đã gồm đủ tiên quyết</span></p>
        <p><strong>${stageCount} chặng</strong><span>xếp theo thứ tự tiên quyết</span></p>
        ${project ? `<p><strong>Dự án ${project.id}</strong><span>${esc(project.name)}</span></p>` : ""}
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
            <span class="plan-phase-head"><strong>${esc(phase.title)}</strong><span>${phase.key === "du-an" ? "Dự án cuối" : `${phase.items.length} học phần`}</span></span></summary>
          <p class="plan-phase-note">${esc(phase.note)}</p>
          <ul class="plan-items">${phase.items.map(planItem).join("")}</ul>
        </details>
      </li>`,
      )
      .join("");

    $("#plan-actions").innerHTML = `<button type="button" class="button secondary" ${goal.table}>${icon("all")} Tra bảng học phần</button>
      <button type="button" class="button secondary" id="plan-csv">${icon("download")} Tải danh sách CSV</button>`;
  }

  function initPlanner() {
    const trackGoals = tracks.map((track) => ({ id: `track:${track.id}`, name: track.name }));
    $("#plan-goal").innerHTML = `<optgroup label="Theo hướng học">${optionList(paths, planner.goal)}</optgroup>
      <optgroup label="Theo chuyên ngành">${optionList(trackGoals, planner.goal)}</optgroup>`;
    renderPlan();
  }

  function openPlanner(goalId) {
    if (planGoal(goalId)) {
      planner.goal = goalId;
      savePlan();
    }
    if (location.hash !== "#ke-hoach") location.hash = "ke-hoach";
    renderView("roadmap");
    renderPlan();
    $("#planner").scrollIntoView({ block: "start", behavior: "instant" });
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
          item.project ? "Dự án" : item.module.stage,
          trackById.get(source.track).name,
          source.prereq.join(", "),
        ];
      }),
    );
    downloadCsv(
      `lo-trinh-ai-ca-nhan-${planner.goal.replace("track:", "")}.csv`,
      ["Chặng", "Mã", "Học phần", "Cấp độ", "Chuyên ngành", "Tiên quyết"],
      rows,
    );
  }

  function renderRouteOverview() {
    const roles = paths.filter((path) => path.id !== "core").length;
    const items = stages.map(
      (stage) =>
        `<li><a href="#chuyen-nganh/${stage.tracks[0]}">${esc(stage.title)}</a><span>${esc(stage.result)}</span></li>`,
    );
    $("#route-overview").innerHTML = `${items.join("")}<li><a href="#huong-hoc">Chọn hướng chuyên sâu và làm dự án</a><span>${roles} hướng theo vai trò và ${tracks.length} chuyên ngành, mỗi hướng kèm dự án thực hành.</span></li>`;
  }

  // Tìm kiếm toàn trang: chuyên ngành, học phần, dự án và tài liệu.
  const searchDialog = $("#search-dialog");
  const searchInput = $("#global-search");
  const trackIndex = new Map(
    tracks.map((track) => [track.id, searchable(`${track.id} ${track.name} ${track.description}`)]),
  );
  const projectIndex = new Map(
    projects.map((project) => [
      project.id,
      searchable(`${project.id} ${project.name} ${project.deliver} ${project.data}`),
    ]),
  );
  const topicList = Object.entries(knowledge).flatMap(([track, topics]) =>
    topics.map((topic, index) => ({
      id: `${track}-kien-thuc-${index + 1}`,
      name: topic.title,
      track,
      anchor: `kien-thuc-${index + 1}`,
      items: topic.items,
    })),
  );
  const topicIndex = new Map(
    topicList.map((topic) => [
      topic.id,
      searchable(`${topic.name} ${topic.items.join(" ")} ${trackById.get(topic.track).name}`),
    ]),
  );
  let searchItems = [];
  let activeResult = 0;
  let searchKey = "";

  function searchGroups(query) {
    const key = searchable(query).trim();
    if (!key) return [{ kind: "track", title: "Chuyên ngành", items: tracks }];
    const pick = (list, index, limit) =>
      list
        .filter((item) => matches(key, index.get(item.id)))
        .map((item) => ({ item, score: relevance(key, item, index.get(item.id)) }))
        .sort((left, right) => left.score - right.score)
        .slice(0, limit)
        .map(({ item }) => item);
    return [
      { kind: "track", title: "Chuyên ngành", items: pick(tracks, trackIndex, 5) },
      { kind: "topic", title: "Chủ đề kiến thức", items: pick(topicList, topicIndex, 5) },
      { kind: "module", title: "Học phần", items: pick(modules, moduleIndex, 8) },
      { kind: "project", title: "Dự án", items: pick(projects, projectIndex, 4) },
      { kind: "resource", title: "Tài liệu", items: pick(resources, resourceIndex, 6) },
    ].filter((group) => group.items.length);
  }

  function searchOption(kind, item, index) {
    const attributes = `id="search-option-${index}" class="search-option" role="option" aria-selected="false" tabindex="-1" data-index="${index}"`;
    const text = (title, detail) =>
      `<span class="search-option-text"><strong>${title}</strong><span>${esc(detail)}</span></span>`;
    const code = (id, name) => `<span class="lesson-id">${id}</span> ${esc(name)}`;
    if (kind === "track") {
      return `<a ${attributes} href="#chuyen-nganh/${item.id}"><span class="search-option-icon tone-${item.tone}">${icon(item.icon)}</span>${text(esc(item.name), item.description)}</a>`;
    }
    if (kind === "topic") {
      const track = trackById.get(item.track);
      const hits = item.items.filter((entry) => searchable(entry).includes(searchKey));
      const detail = `${track.name} · ${(hits.length ? hits : item.items).slice(0, 2).join(", ")}`;
      return `<a ${attributes} href="#chuyen-nganh/${item.track}/${item.anchor}"><span class="search-option-icon tone-${track.tone}">${icon("list")}</span>${text(esc(item.name), detail)}</a>`;
    }
    if (kind === "module" || kind === "project") {
      const track = trackById.get(item.track);
      const detail = kind === "module" ? `${track.name} · ${item.stage}` : `Dự án · ${track.name}`;
      return `<button type="button" ${attributes} data-search-${kind}="${item.id}"><span class="search-option-icon tone-${track.tone}">${icon(kind === "module" ? track.icon : "flask")}</span>${text(code(item.id, item.name), detail)}</button>`;
    }
    return `<a ${attributes} href="${esc(item.url)}" target="_blank" rel="noopener noreferrer"><span class="search-option-icon">${icon("book")}</span>${text(esc(item.name), `${item.kind} · ${trackById.get(item.track).name}`)}${icon("external")}</a>`;
  }

  function highlightResult() {
    const options = [...$("#global-results").querySelectorAll(".search-option")];
    options.forEach((option, index) =>
      option.setAttribute("aria-selected", String(index === activeResult)),
    );
    const active = options[activeResult];
    if (active) {
      searchInput.setAttribute("aria-activedescendant", active.id);
      active.scrollIntoView({ block: "nearest" });
    } else {
      searchInput.removeAttribute("aria-activedescendant");
    }
  }

  function renderSearch() {
    searchKey = searchable(searchInput.value).trim();
    const groups = searchGroups(searchInput.value);
    searchItems = groups.flatMap((group) => group.items);
    activeResult = Math.min(activeResult, Math.max(searchItems.length - 1, 0));
    let index = 0;
    $("#global-results").innerHTML = groups.length
      ? groups
          .map(
            (group) =>
              `<div class="search-group" role="group" aria-label="${group.title}"><p class="search-group-title" aria-hidden="true">${group.title}</p>${group.items
                .map((item) => searchOption(group.kind, item, index++))
                .join("")}</div>`,
          )
          .join("")
      : '<p class="search-empty">Không tìm thấy kết quả. Thử từ khóa khác như “RAG”, “ROS 2” hoặc “MA02”.</p>';
    highlightResult();
  }

  function openSearch() {
    if (dialog.open) dialog.close();
    if (!searchDialog.open) searchDialog.showModal();
    activeResult = 0;
    renderSearch();
    searchInput.focus();
    searchInput.select();
  }

  function renderView(view, guideId = "") {
    if (view === state.view && guideId === state.guideId) return;
    state.view = view;
    state.guideId = guideId;
    if (view !== "maps") {
      disconnectGraph?.();
      disconnectGraph = undefined;
    }
    document.querySelectorAll(".view").forEach((section) => {
      section.hidden = section.id !== `${view}-view`;
    });
    for (const id of Object.keys(headers)) {
      const tab = $(`.main-nav [data-view="${id}"]`);
      if (id === view) tab.setAttribute("aria-current", "page");
      else tab.removeAttribute("aria-current");
    }
    // Trên mobile thanh menu cuộn ngang: đưa tab đang mở vào giữa.
    const nav = $(".main-nav");
    const activeTab = nav.querySelector('[aria-current="page"]');
    if (activeTab && nav.scrollWidth > nav.clientWidth) {
      nav.scrollLeft = activeTab.offsetLeft - (nav.clientWidth - activeTab.offsetWidth) / 2;
    }
    if (view === "guide") {
      renderGuide(guideId);
      $("#guide-title").focus({ preventScroll: true });
      document.title = `${trackById.get(guideId).name} | Lộ trình AI`;
    } else {
      document.title = "Lộ trình AI";
    }
    if (view === "paths") renderPaths();
    if (view === "projects") renderProjects();
    if (view === "resources") renderResources();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Cuộn tới một phần trong trang hướng dẫn (ví dụ một chủ đề của bản đồ kiến thức) và làm nổi nó.
  function focusAnchor(elementId) {
    const target = document.getElementById(elementId);
    if (!target) return;
    document.querySelectorAll(".is-target").forEach((element) => element.classList.remove("is-target"));
    target.classList.add("is-target");
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }

  function readHash() {
    const hash = location.hash.slice(1);
    if (hash === "main" && state.view) return;
    if (hash === "ke-hoach") {
      renderView("roadmap");
      $("#planner").scrollIntoView({ block: "start", behavior: "instant" });
      return;
    }
    if (hash === "so-do" || hash.startsWith("so-do/")) {
      const [, mode, selection, detailMode] = hash.split("/");
      renderView("maps");
      renderMap(mode, selection, detailMode);
      return;
    }
    if (hash.startsWith("chuyen-nganh/")) {
      const [guideId, anchor] = hash.slice("chuyen-nganh/".length).split("/");
      if (guideById.has(guideId)) {
        renderView("guide", guideId);
        if (anchor) focusAnchor(`${guideId}-${anchor}`);
        return;
      }
    }
    const view = Object.keys(headers).find((id) => headers[id] === hash);
    renderView(view || "roadmap");
  }

  renderGuideIndex();
  renderRouteOverview();
  initPlanner();
  renderTracks();
  renderRows();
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
    [...new Set(resources.map((source) => source.kind))].sort().map((kind) => [kind, kind]),
  );
  readHash();

  window.addEventListener("hashchange", readHash);
  $("#close-detail").addEventListener("click", () => dialog.close());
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
  $("#open-search").addEventListener("click", openSearch);
  $("#close-search").addEventListener("click", () => searchDialog.close());
  searchInput.addEventListener("input", () => {
    activeResult = 0;
    renderSearch();
  });
  searchInput.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      if (!searchItems.length) return;
      const step = event.key === "ArrowDown" ? 1 : -1;
      activeResult = (activeResult + step + searchItems.length) % searchItems.length;
      highlightResult();
    } else if (event.key === "Enter") {
      event.preventDefault();
      $('#global-results [aria-selected="true"]')?.click();
    }
  });
  $("#global-results").addEventListener("pointermove", (event) => {
    const option = event.target.closest(".search-option");
    if (option && Number(option.dataset.index) !== activeResult) {
      activeResult = Number(option.dataset.index);
      highlightResult();
    }
  });
  $("#global-results").addEventListener("click", (event) => {
    const option = event.target.closest(".search-option");
    if (!option) return;
    searchDialog.close();
    if (option.dataset.searchModule) showModule(option.dataset.searchModule);
    if (option.dataset.searchProject) showProject(option.dataset.searchProject);
  });

  const toTop = $("#to-top");
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");
  window.addEventListener(
    "scroll",
    () => {
      toTop.hidden = window.scrollY < 600;
    },
    { passive: true },
  );
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion.matches ? "instant" : "smooth" });
    $(".topbar .brand").focus({ preventScroll: true });
  });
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
    $(selector).addEventListener("input", renderResources);
  }

  $("#map-content").addEventListener("change", (event) => {
    const { id, value } = event.target;
    if (id === "map-role") location.hash = value ? `so-do/tong-quan/${value}` : "so-do";
    if (id === "map-track") {
      const first = modules.find((module) => module.track === value);
      location.hash = `so-do/tien-quyet/${first.id}`;
    }
    if (id === "map-module") location.hash = `so-do/tien-quyet/${value}`;
    if (id === "map-flow") location.hash = `so-do/quy-trinh/${value}`;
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
    if (event.target.closest("[data-close-detail]")) dialog.close();
    const trigger = event.target.closest(
      "button[data-module],button[data-project],button[data-path],button[data-track],button[data-guide-table],button[data-plan-goal]",
    );
    if (!trigger) return;
    const { module, project, path, track, guideTable, planGoal: planTarget } = trigger.dataset;
    if (planTarget) openPlanner(planTarget);
    if (module) showModule(module);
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
