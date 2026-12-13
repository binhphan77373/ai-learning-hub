import { moduleHref, projectHref } from "./routes.js";

export function renderPaths(model) {
  const { esc, t, html, href, icon, paths, tracks, stages, pathSummary, moduleById } = model;

  function pathMeta(path) {
    const { route, project } = pathSummary(path);
    return path.id === "core"
      ? t`${stages.length} chặng · ${route.length} học phần · dự án ${project.id}`
      : t`${path.goals.length} học phần trọng tâm · ${route.length} học phần tính cả tiên quyết`;
  }

  return paths
    .map((path) => {
      const tone = tracks.find((track) => track.icon === path.icon)?.tone ?? "blue";
      const goals = path.goals
        .map(
          (id) =>
            `<a href="${href(moduleHref(id))}" data-module="${id}">${esc(moduleById.get(id).name)}</a>`,
        )
        .join("");
      return html`<article class="card">
      <div class="card-icon tone-${tone}">${icon(path.icon)}</div>
      <h2>${esc(path.name)}</h2>
      <div class="card-meta">${esc(pathMeta(path))}</div>
      <p>${esc(path.about)}</p><div class="detail-links path-goals">${goals}</div>
      <div class="card-footer"><a class="button primary" href="${href(`ke-hoach/?goal=${path.id}`)}" data-select-plan>Lập lộ trình</a>
        <a class="button secondary" href="${href(`bang-hoc/?path=${path.id}`)}">Mở bảng học</a>
        <a class="button secondary" href="${href(projectHref(path.project))}" data-project="${path.project}">${t`Dự án gợi ý: ${path.project}`}</a></div>
    </article>`;
    })
    .join("");
}
