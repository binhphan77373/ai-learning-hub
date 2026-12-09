import { projectHref } from "./routes.js";
import { rankMatches, searchable } from "./search-utils.js";
import { readFilterQuery, restoreControls, writeQuery } from "./url-state.js";

export function orderProjects(projects, projectPlans) {
  const priority = (project) => projectPlans[project.id] ? 0 : project.examples.length ? 1 : 2;
  return projects.slice().sort((first, second) => priority(first) - priority(second));
}

export function renderProjectCards(model, shown) {
  const { esc, t, html, href, icon, trackById, projectPlans, withPrerequisites } = model;
  return shown.length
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
        <div class="card-footer"><a class="button secondary" href="${href(projectHref(project.id))}" aria-label="${buttonLabel} ${esc(project.name)}">${buttonLabel}</a></div>
      </article>`;
          })
          .join("")
      : html`<div class="empty"><h3>Không tìm thấy dự án</h3><p>Thử từ khóa hoặc chuyên ngành khác.</p></div>`;
}

export function initProjects(model, { $ }) {
  const { t, projects, tracks, projectPlans, projectIndex } = model;
  const fields = { track: $("#project-track"), content: $("#project-contents"), q: $("#project-search") };
  for (const track of tracks) {
    if (projects.some((project) => project.track === track.id)) fields.track.add(new Option(track.name, track.id));
  }
  const ordered = orderProjects(projects, projectPlans);

  function renderProjects() {
    const trackFilter = $("#project-track").value;
    const contents = $("#project-contents").value;
    const query = searchable($("#project-search").value).trim();
    const available = ordered.filter((project) => {
      const meetsContents =
        !contents || (contents === "plans" ? projectPlans[project.id] : project.examples.length);
      return (!trackFilter || project.track === trackFilter) && meetsContents;
    });
    const shown = query ? rankMatches(available, projectIndex(), query).items : available;
    $("#project-result-count").textContent = t`${shown.length} dự án`;
    $("#project-cards").innerHTML = renderProjectCards(model, shown);
  }

  for (const [name, field] of Object.entries(fields)) {
    field.addEventListener(name === "q" ? "input" : "change", () => {
      writeQuery({ [name]: field.value }, { replace: name === "q" });
      renderProjects();
    });
  }
  function read() {
    restoreControls(fields, readFilterQuery());
    renderProjects();
  }
  window.addEventListener("popstate", read);
  read();
}
