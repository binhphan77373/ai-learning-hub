import { ranks as graphRanks } from "./diagram-graph.js";
import { workflowExample } from "./workflow-example.js";
import { planQuery } from "../planning/plan-preferences.js";
import { moduleHref, projectHref, mapRoute } from "../core/routes.js";
import { pathPlan, pathScopeField } from "../planning/study-plan.js";

export function mapTrack({ trackById, t, href, icon, esc }, id, relation = "") {
  const track = trackById.get(id);
  const labels = { goal: t("Nhánh có mốc học"), planned: t("Có trong tuyến") };
  return `<a class="branch-link tone-${track.tone}" ${relation ? `data-relation="${relation}"` : ""} href="${href(`chuyen-nganh/${id}/`)}">
    ${icon(track.icon)}<span>${esc(track.name)}${labels[relation] ? `<small>${labels[relation]}</small>` : ""}</span>
  </a>`;
}

export function renderMapStages(model) {
  const { html, coreIds, href, icon, stages, esc } = model;
  return html`<section class="map-panel" aria-labelledby="stages-title" data-map-panel="chang-nen-tang">
    <header class="map-heading map-heading-actions">
      <div><h2 id="stages-title">Các chặng nền tảng chung</h2>
        <p>${coreIds.size} học phần theo thứ tự tiên quyết. Mở từng chặng để xem nội dung.</p></div>
      <a class="button secondary" href="${href("bang-hoc/?path=core")}">${icon("all")} Mở bảng học phần nền tảng</a>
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
                `<li><a class="map-lesson" href="${href(moduleHref(module.id))}" data-module="${module.id}"><span class="lesson-id">${module.id}</span>${esc(module.name)}</a></li>`,
            )
            .join("")}</ul>
          <div class="phase-tracks">${stage.tracks.map((id) => mapTrack(model, id)).join("")}</div>
        </details>
      </li>`,
      )
      .join("")}</ol>
  </section>`;
}

export function mapPage(model, path) {
  const { t, mapData, moduleById, pathById, coreIds } = model;
  const route = mapRoute(path, mapData);
  const { mode, selection } = route;
  let title, description;
  if (mode === "tien-quyet") {
    const module = moduleById.get(selection);
    title = `${t("Tiên quyết")} · ${module.id} · ${module.name}`;
    description = `${t("Sơ đồ tiên quyết")} · ${module.id} · ${module.skills}`;
  } else if (mode === "quy-trinh") {
    const flow = mapData.flows.find((item) => item.id === selection);
    title = `${t("Quy trình dự án")} · ${flow.title}`;
    description = flow.about;
  } else if (mode === "chang-nen-tang") {
    title = t("Các chặng nền tảng chung");
    description = t`${coreIds.size} học phần theo thứ tự tiên quyết. Mở từng chặng để xem nội dung.`;
  } else {
    const role = pathById.get(selection);
    title = role ? `${t("Bản đồ các nhánh")} · ${role.name}` : t("Sơ đồ lộ trình AI");
    description = role?.about ?? t("Chọn chuyên ngành, lần theo chuỗi tiên quyết hoặc xem các bước triển khai dự án.");
  }
  return { ...route, title, description };
}

// Các hàm này dùng chung cho HTML tĩnh và khi người đọc chuyển tab.
export function createMapViews(model) {
  const {
    esc,
    t,
    html,
    href,
    icon,
    optionList,
    mapData,
    paths,
    pathById,
    trackById,
    moduleById,
    modulesByTrack,
    tracks,
    dependentsById,
    withPrerequisites,
  } = model;

  function staticLinks(items, mode) {
    return `<noscript><ul>${items
      .map(({ id, name, title }) => `<li><a href="${href(`so-do/${mode}/${id}/`)}">${esc(name ?? title)}</a></li>`)
      .join("")}</ul></noscript>`;
  }

  function mapOverview(selection, scope) {
    const path = pathById.get(selection);
    const plan = path && pathPlan(model, path, scope);
    const route = plan?.modules ?? [];
    const goals = plan?.milestones ?? [];
    const included = new Set(route.map((module) => module.track));
    const goalTracks = new Set(goals.map((module) => module.track));
    const branch = (id) =>
      mapTrack(model, id, path && (goalTracks.has(id) ? "goal" : included.has(id) ? "planned" : "outside"));
    const roleOptions = [{ id: "", name: t("Tất cả chuyên ngành") }, ...paths];
    return html`<section class="map-panel" aria-labelledby="branch-title">
      <header class="map-heading branch-heading">
        <div><h2 id="branch-title">Từ nền tảng đến chuyên ngành</h2>
          <p>Chọn mục tiêu để làm nổi các nhánh cần học.</p></div>
        <div class="branch-controls">
          <label class="map-role-field">Mục tiêu học
            <span class="select-field"><select id="map-role">${optionList(roleOptions, path?.id || "")}</select></span>
          </label>
          ${plan && !plan.goal.core ? pathScopeField(model, scope) : ""}
        </div>
      </header>
      ${staticLinks(paths, "tong-quan")}
      ${path ? routeSummary(path, plan, scope) : ""}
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

  function routeSummary(path, plan, scope) {
    const {
      goal: { project },
      modules: route,
      extra,
      milestones: goals,
    } = plan;
    const query = esc(planQuery(path.id, scope));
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
      <div class="flow-actions"><a class="button primary" href="${href(`ke-hoach/?${query}`)}" data-select-plan>${icon("route")} Lập lộ trình</a>
        <a class="button secondary" href="${href(`bang-hoc/?${query}`)}" data-plan-table>Tra bảng học phần</a>
        <a class="button secondary" href="${href(projectHref(project.id))}" data-project="${project.id}">${icon("flask")} Xem dự án gợi ý</a></div>
    </section>`;
  }

  function mapModuleLink(module) {
    const track = trackById.get(module.track);
    return `<li><a class="dependency-link tone-${track.tone}" href="${href(`so-do/tien-quyet/${module.id}/`)}">
      <span class="lesson-id">${module.id} · ${esc(track.name)}</span>
      <strong>${esc(module.name)}</strong></a></li>`;
  }

  function mapDependencies(selection, expanded) {
    const current = moduleById.get(selection);
    return html`<section class="map-panel dependency-panel" aria-labelledby="dependency-title">
      <header class="map-heading"><h2 id="dependency-title">Tiên quyết học phần</h2></header>
      <div class="map-controls dependency-controls">
        <label class="map-search">Tìm theo mã, tên hoặc kỹ năng
          <span class="search-field">${icon("search")}<input id="map-search" type="search" placeholder="Ví dụ AG10, RAG, ROS 2…" autocomplete="off" /></span>
        </label>
        <label>Chuyên ngành<span class="select-field"><select id="map-track">${optionList(tracks, current.track)}</select></span></label>
        <label>Học phần<span class="select-field"><select id="map-module" data-track="${current.track}">${optionList(modulesByTrack.get(current.track), selection)}</select></span></label>
        <div id="map-search-results" hidden><p id="map-search-count" role="status"></p><ul id="map-search-links"></ul></div>
      </div>
      <div id="dependency-details">${dependencyDetails(current, expanded)}</div>
    </section>`;
  }

  function dependencyDetails(current, expanded) {
    const track = trackById.get(current.track);
    const prerequisites = current.prereq.map((id) => moduleById.get(id));
    const dependents = dependentsById.get(current.id);
    const sequence = withPrerequisites(current.prereq);
    return html`<div class="dependency-grid">
        <section class="dependency-current tone-${track.tone}">
          <span class="lesson-id">${current.id} · ${esc(track.name)}</span>
          <h3 id="dependency-current-title" tabindex="-1">${esc(current.name)}</h3>
          <p>${esc(current.skills)}</p>
          <div class="dependency-actions">
            <a class="button primary" href="${href(moduleHref(current.id))}" data-module="${current.id}">Đọc học phần</a>
            ${sequence.length ? html`<a class="button secondary" href="${href(`so-do/tien-quyet/${current.id}/chuoi/`)}" data-open-chain aria-controls="map-chain">Xem cả chuỗi</a>` : ""}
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
      ${sequence.length ? prerequisiteChart(sequence, current, expanded) : ""}`;
  }

  function prerequisiteChart(sequence, current, expanded) {
    const ranks = graphRanks([...sequence, current]);
    return html`<details class="prerequisite-chain" id="map-chain" data-goal="${current.id}" ${expanded ? "open data-expanded" : ""}>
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
      ${staticLinks(mapData.flows, "quy-trinh")}
      ${current.example ? workflowExample(model, current.example) : ""}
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

  function renderPanel({ mode, selection, expanded }, scope = "full") {
    if (mode === "tien-quyet") return mapDependencies(selection, expanded);
    if (mode === "quy-trinh") return mapWorkflow(selection);
    if (mode === "chang-nen-tang") return renderMapStages(model);
    return mapOverview(selection, scope);
  }

  return { renderPanel, dependencyDetails, prerequisiteGraph };
}
