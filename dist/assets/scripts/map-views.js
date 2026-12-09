import { moduleHref } from "./routes.js";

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
