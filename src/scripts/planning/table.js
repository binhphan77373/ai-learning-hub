import { planScope } from "./plan-preferences.js";
import { planGoal, studyPlan } from "./study-plan.js";
import { moduleHref } from "../core/routes.js";
import { matches, searchable, searchTerms } from "../search/search-utils.js";
import {
  bindSpreadsheetDownloads,
  planSelection,
  resourceUrls,
  spreadsheetSelection,
  withResourceColumns,
} from "./spreadsheet.js";
import { readFilterQuery, writeQuery } from "../core/url-state.js";

function resultKey(modules) {
  const ids = modules.map(({ id }) => id).join(",");
  // FNV-1a tạo hậu tố ngắn theo thứ tự mã học phần được xuất.
  let hash = 2166136261;
  for (let index = 0; index < ids.length; index++) {
    hash = Math.imul(hash ^ ids.charCodeAt(index), 16777619);
  }
  return (hash >>> 0).toString(36);
}

export function renderTracks({ t, tracks, modulesByTrack, modules, esc, icon }) {
  const opts = [
    { id: "", name: t("Tất cả học phần"), icon: "all", tone: "blue", count: modules.length },
    ...tracks.map((track) => ({
      ...track,
      count: modulesByTrack.get(track.id).length,
    })),
  ];
  return opts
    .map(
      (track) =>
        `<button class="track-filter tone-${track.tone}" type="button" data-track="${track.id}" aria-pressed="${!track.id}" title="${esc(track.description || track.name)}">
          ${icon(track.icon)}<span>${esc(track.name)}</span><span class="track-count">${track.count}</span>
        </button>`,
    )
    .join("");
}

export function renderTableRows({ esc, t, href, trackById, stageIndex, stages, levels }, modules, core = false) {
  return modules
    .map((module) => {
      const stage = stageIndex.get(module.id);
      const subtitle = [
        core && stage !== undefined ? t`Chặng ${stage + 1}: ${stages[stage].title}` : trackById.get(module.track).name,
        module.skills,
      ].join(" · ");
      return `<tr>
      <td><a class="lesson-title" data-module="${module.id}" href="${href(moduleHref(module.id))}"><span class="lesson-id">${module.id}</span><span>${esc(module.name)}</span></a>
        <div class="lesson-sub">${esc(subtitle)}</div></td>
      <td><span class="level ${levels[module.stage]}">${t(module.stage)}</span></td>
      <td class="prereq-ids">${module.prereq.length ? module.prereq.join(", ") : "—"}</td>
    </tr>`;
    })
    .join("");
}

export function initTable(model, { $, siteRoot }) {
  const { esc, t, href, trackById, pathById, moduleIndex, levels, modules, stages, stageIndex, english } = model;
  const search = $("#module-search");
  const stage = $("#stage-filter");
  const trackFilters = $("#track-filters");
  const clearFilters = $("#clear-filters");
  const downloads = $("#module-downloads");
  const exportButtons = downloads.querySelectorAll("button[data-export-format]");
  const empty = { goal: "", scope: "", track: "", path: "", q: "", stage: "" };
  const state = { shown: modules };

  // Các hàng mặc định đã có trong HTML. Dùng lại cả khi bỏ bộ lọc.
  const moduleTableBody = $("#module-rows");
  const moduleRows = new Map(modules.map((item, i) => [item.id, moduleTableBody.rows[i]]));
  const coreModuleRows = new Map();
  let showCoreStages = false;

  function setModuleRows(shown, core) {
    const cache = core ? coreModuleRows : moduleRows;
    const missing = shown.filter((module) => !cache.has(module.id));
    if (missing.length) {
      const allMissing = missing.length === shown.length;
      const buffer = allMissing ? moduleTableBody : document.createElement("tbody");
      buffer.innerHTML = renderTableRows(model, missing, core);
      missing.forEach((module, index) => cache.set(module.id, buffer.rows[index]));
      if (allMissing) return;
    }
    // Chỉ gỡ hoặc chèn các hàng thay đổi. Hàng vẫn hiển thị được giữ nguyên nên trình duyệt dùng lại kết quả
    // bố cục của chúng, mỗi lần gõ khi lọc không phải tính lại kích thước của cả bảng.
    const rows = shown.map((module) => cache.get(module.id));
    const keep = new Set(rows);
    for (const row of [...moduleTableBody.rows]) if (!keep.has(row)) row.remove();
    let next = moduleTableBody.firstElementChild;
    for (const row of rows) {
      if (row === next) next = next.nextElementSibling;
      else moduleTableBody.insertBefore(row, next);
    }
  }

  function renderRows(resetScroll = false) {
    const available = state.plan?.modules ?? modules;
    const terms = searchTerms(searchable(state.query).trim());
    const index = terms.length ? moduleIndex() : null;
    const shown = available.filter(
      (module) =>
        (!state.track || module.track === state.track) &&
        (!state.stage || levels[module.stage] === state.stage) &&
        (!index || matches(terms, index.get(module.id).text)),
    );
    const core = state.plan?.goal.core ?? false;
    if (
      core !== showCoreStages ||
      shown.length !== state.shown.length ||
      shown.some((module, index) => module !== state.shown[index])
    ) {
      setModuleRows(shown, core);
      showCoreStages = core;
    }
    state.shown = shown;

    const activeTags = state.track ? [trackById.get(state.track).name] : [];
    if (state.plan) {
      activeTags.push(state.plan.goal.name);
      if (!core) activeTags.push(t(state.scope === "full" ? "Học đủ nền tảng chung" : "Chỉ học phần cần cho mục tiêu"));
    }
    const countText = t`${state.shown.length} học phần`;
    $("#active-filter").innerHTML =
      activeTags.map((tag) => `<span class="filter-chip">${esc(tag)}</span>`).join("") + `<span>${countText}</span>`;
    clearFilters.hidden = !(state.plan || state.track || state.query || state.stage);
    for (const button of exportButtons) button.disabled = state.shown.length === 0;
    $("#module-empty").hidden = state.shown.length > 0;
    $(".sheet-scroll").hidden = state.shown.length === 0;
    if (resetScroll) $(".sheet-scroll").scrollTop = 0;
  }

  function updateActiveTrack() {
    const current = trackFilters.querySelector('[aria-pressed="true"]');
    const active = state.plan ? null : trackFilters.querySelector(`[data-track="${state.track}"]`);
    if (current === active) return;
    current?.setAttribute("aria-pressed", "false");
    active?.setAttribute("aria-pressed", "true");
    if (active && trackFilters.scrollWidth > trackFilters.clientWidth) {
      const button = active.getBoundingClientRect();
      const list = trackFilters.getBoundingClientRect();
      trackFilters.scrollLeft += button.left - list.left - (list.width - button.width) / 2;
    }
  }

  function spreadsheetData() {
    const columns = [
      t("Mã"),
      t("Chuyên ngành"),
      t("Học phần"),
      t("Liên kết học phần"),
      t("Cấp độ"),
      t("Chặng nền tảng"),
      t("Tiên quyết"),
      t("Kiến thức"),
      t("Công cụ"),
      t("Bài thực hành"),
      t("Kết quả cần kiểm chứng"),
    ];
    const rows = state.shown.map((module) => ({
      values: [
        module.id,
        trackById.get(module.track).name,
        module.name,
        new URL(href(moduleHref(module.id)), siteRoot).href,
        t(module.stage),
        stageIndex.has(module.id)
          ? t`Chặng ${stageIndex.get(module.id) + 1}: ${stages[stageIndex.get(module.id)].title}`
          : "",
        module.prereq.join(", "),
        module.skills,
        module.tools,
        module.practice,
        module.result,
      ],
      links: resourceUrls(module.refs, model, siteRoot),
    }));
    const name = english ? "ai-roadmap" : "lo-trinh-ai";
    const selection = state.plan
      ? planSelection(state.goal, state.scope, english)
      : spreadsheetSelection("", state.track, english);
    const level = state.stage && searchTerms(searchable(stage.selectedOptions[0].text).trim()).join("-");
    const results = searchable(state.query).trim() ? `${english ? "search" : "tim"}-${resultKey(state.shown)}` : "";
    const filename = [name, selection, level, results].filter(Boolean).join("-");
    return { filename, sheet: t("Học phần"), ...withResourceColumns(columns, rows, t) };
  }

  function renderQuery(resetScroll = false) {
    const params = readFilterQuery({ stage: levels });
    const path = params.get("path");
    const track = params.get("track");
    const level = params.get("stage");
    // Các liên kết ?path= cũ chỉ tính những học phần cần cho mục tiêu.
    const explicit = params.get("goal");
    const goal = planGoal(model, explicit);
    const legacy = !goal && pathById.has(path);
    const id = legacy ? path : explicit;
    const scope = legacy && !params.has("scope") ? "lean" : planScope(params.get("scope"));
    if (id !== state.goal || scope !== state.scope) {
      const selected = legacy ? planGoal(model, path) : goal;
      state.goal = id;
      state.scope = scope;
      state.plan = selected && studyPlan(model, selected, scope);
    }
    state.track = !state.plan && trackById.has(track) ? track : "";
    state.query = params.get("q") ?? "";
    state.stage = Object.values(levels).includes(level) ? level : "";
    if (search.value !== state.query) search.value = state.query;
    stage.value = state.stage;
    renderRows(resetScroll);
    updateActiveTrack();
  }

  trackFilters.addEventListener("click", (event) => {
    const button = event.target.closest("[data-track]");
    if (!button) return;
    writeQuery({ track: button.dataset.track, path: "", goal: "", scope: "" });
    renderQuery(true);
  });
  search.addEventListener("input", () => {
    writeQuery({ q: search.value }, { replace: true });
    renderQuery(true);
  });
  stage.addEventListener("change", () => {
    writeQuery({ stage: stage.value });
    renderQuery(true);
  });
  clearFilters.addEventListener("click", () => {
    writeQuery(empty);
    renderQuery(true);
    search.focus();
  });
  bindSpreadsheetDownloads(downloads, $("#module-download-status"), spreadsheetData);
  window.addEventListener("popstate", () => renderQuery(true));
  renderQuery();
  trackFilters.inert = false;
  trackFilters.closest(".board").removeAttribute("aria-busy");
  stage.disabled = false;
}
