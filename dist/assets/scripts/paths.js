import { changePathScope, planQuery, readPathScope } from "./plan-preferences.js";
import { moduleHref, projectHref } from "./routes.js";
import { pathPlan } from "./study-plan.js";

export function renderPaths(model) {
  const { esc, t, html, href, icon, paths, tracks, stages } = model;

  function pathMeta(path, full) {
    if (full.goal.core) return esc(t`${stages.length} chặng · ${full.modules.length} học phần · dự án ${path.project}`);
    const summary = (count) => esc(t`${path.goals.length} học phần trọng tâm · ${count} học phần tính cả tiên quyết`);
    const fullLabel = summary(full.modules.length);
    const leanLabel = summary(pathPlan(model, path, "lean").modules.length);
    return `<span data-full="${fullLabel}" data-lean="${leanLabel}">${fullLabel}</span>`;
  }

  return paths
    .map((path) => {
      const full = pathPlan(model, path, "full");
      const query = esc(planQuery(path.id, "full"));
      const tone = tracks.find((track) => track.icon === path.icon)?.tone ?? "blue";
      const goals = full.milestones
        .map(
          ({ id, name }) =>
            `<a href="${href(moduleHref(id))}" data-module="${id}">${esc(name)}</a>`,
        )
        .join("");
      return html`<article class="card">
      <div class="card-icon tone-${tone}">${icon(path.icon)}</div>
      <h2>${esc(path.name)}</h2>
      <div class="card-meta">${pathMeta(path, full)}</div>
      <p>${esc(path.about)}</p><div class="detail-links path-goals">${goals}</div>
      <div class="card-footer"><a class="button primary" href="${href(`ke-hoach/?${query}`)}" data-select-plan>Lập lộ trình</a>
        <a class="button secondary" href="${href(`bang-hoc/?${query}`)}" data-plan-table>Mở bảng học</a>
        <a class="button secondary" href="${href(projectHref(path.project))}" data-project="${path.project}">${t`Dự án gợi ý: ${path.project}`}</a></div>
    </article>`;
    })
    .join("");
}

// Dùng hai số liệu dựng sẵn để trang Hướng học không phải tải toàn bộ danh mục.
export function initPaths(cards, field) {
  function render() {
    const scope = readPathScope();
    field.value = scope;
    for (const count of cards.querySelectorAll("[data-full][data-lean]")) count.textContent = count.dataset[scope];
    for (const link of cards.querySelectorAll("[data-select-plan], [data-plan-table]")) {
      const url = new URL(link.href);
      url.searchParams.set("scope", scope);
      link.href = url.href;
    }
  }
  field.addEventListener("change", () => {
    changePathScope(field.value);
    render();
  });
  window.addEventListener("popstate", render);
  render();
  field.disabled = false;
}
