import { planQuery, planScope, readPlanPreferences, savePlanPreferences } from "./plan-preferences.js";
import { planGoal, studyPlan } from "./study-plan.js";
import { moduleHref, projectHref } from "../core/routes.js";
import { bindSpreadsheetDownloads, planSelection, resourceUrls, withResourceColumns } from "./spreadsheet.js";
import { readQuery, writeQuery } from "../core/url-state.js";

export function initPlannerView(model, { $, siteRoot }) {
  const { esc, t, html, href, tracks, paths, trackById, optionList, english } = model;
  const tableLink = $("#plan-table-link");

  function readPlan() {
    const params = readQuery();
    const preferences =
      params.has("goal") || params.has("scope")
        ? { goal: params.get("goal"), scope: planScope(params.get("scope")) }
        : readPlanPreferences();
    return { goal: planGoal(model, preferences.goal) ? preferences.goal : "core", scope: preferences.scope };
  }

  let planner = readPlan();
  let renderedGoal;
  let plan;

  function planItem(item) {
    const attribute = item.project ? "data-project" : "data-module";
    const destination = item.project ? projectHref(item.id) : moduleHref(item.id);
    const level = item.project ? t("Dự án") : t(item.module.stage);
    return `<li class="plan-item"><a class="plan-item-name" href="${href(destination)}" ${attribute}="${item.id}"><span class="lesson-id">${item.id}</span><span>${esc(item.name)}</span></a><span class="plan-item-meta">${esc(level)}</span></li>`;
  }

  function renderPlan() {
    plan = studyPlan(model, planGoal(model, planner.goal), planner.scope);
    const { goal, optional, modules, phases } = plan;
    const moduleCount = modules.length;
    const { project } = goal;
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

    tableLink.href = href(`bang-hoc/?${planQuery(planner.goal, planner.scope)}`);
  }

  function initPlanner() {
    const trackGoals = tracks.map((track) => ({ id: `track:${track.id}`, name: track.name }));
    $("#plan-goal").innerHTML = html`<optgroup label="Theo hướng học">${optionList(paths, planner.goal)}</optgroup>
      <optgroup label="Theo chuyên ngành">${optionList(trackGoals, planner.goal)}</optgroup>`;
    renderPlan();
  }

  function spreadsheetData() {
    const rows = plan.phases.flatMap((phase) =>
      phase.items.map((item) => {
        const source = item.project ?? item.module;
        const destination = item.project ? projectHref(item.id) : moduleHref(item.id);
        const refs = item.project ? [...item.project.examples, ...source.refs] : source.refs;
        return {
          values: [
            phase.title,
            item.id,
            item.name,
            new URL(href(destination), siteRoot).href,
            item.project ? t("Dự án") : t(item.module.stage),
            trackById.get(source.track).name,
            source.prereq.join(", "),
          ],
          links: resourceUrls(refs, model, siteRoot),
        };
      }),
    );
    const name = english ? "ai-study-plan" : "lo-trinh-ai-ca-nhan";
    const filename = `${name}-${planSelection(planner.goal, planner.scope, english)}`;
    const columns = [
      t("Chặng"),
      t("Mã"),
      t("Học phần"),
      t("Liên kết"),
      t("Cấp độ"),
      t("Chuyên ngành"),
      t("Tiên quyết"),
    ];
    return { filename, sheet: t("Lộ trình của bạn"), ...withResourceColumns(columns, rows, t) };
  }

  $("#planner").addEventListener("change", (event) => {
    const { id, value } = event.target;
    if (id === "plan-goal") planner.goal = value;
    else if (id === "plan-scope") planner.scope = value;
    else return;
    savePlanPreferences(planner);
    writeQuery({ goal: planner.goal, scope: planner.scope });
    renderPlan();
  });
  bindSpreadsheetDownloads($("#plan-downloads"), $("#plan-download-status"), spreadsheetData);
  window.addEventListener("popstate", () => {
    planner = readPlan();
    renderPlan();
  });
  // Normalize the active preference so copying the current URL also works for a saved plan.
  writeQuery({ goal: planner.goal, scope: planner.scope }, { replace: true });
  initPlanner();
}
