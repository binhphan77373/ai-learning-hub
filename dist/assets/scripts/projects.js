import { projectHref } from "./routes.js";
import { rankMatches, searchable } from "./search-utils.js";
import { readFilterQuery, restoreControls, writeQuery } from "./url-state.js";

const projectGroups = [
  ["plans", "Có kế hoạch thực hành", "Xem kế hoạch thực hành"],
  ["examples", "Có mã mẫu", "Xem đề bài và mã mẫu"],
  ["briefs", "Chỉ có đề bài", "Xem đề bài"],
];

function projectGroup({ projectPlans }, project) {
  if (projectPlans[project.id]) return 0;
  return project.examples.length ? 1 : 2;
}

export function renderProjectList(model, shown, { group = true } = {}) {
  const { esc, t, html, href, icon, trackById, projectModuleSummary } = model;
  if (!shown.length) {
    return html`<div class="empty"><h3>Không tìm thấy dự án</h3><p>Thử từ khóa hoặc chuyên ngành khác.</p></div>`;
  }
  const cards = (items) => `<div class="card-grid">${items.map((project) => {
    const track = trackById.get(project.track);
    const buttonLabel = t(projectGroups[projectGroup(model, project)][2]);
    return html`<article class="card">
        <div class="card-icon tone-${track.tone}">${icon(track.icon)}</div>
        <div class="card-meta"><span class="lesson-id">${project.id}</span> · ${esc(track.name)}</div>
        <h3>${esc(project.name)}</h3><p>${esc(project.deliver)}</p>
        <div class="card-meta">${esc(projectModuleSummary(project))}</div>
        <div class="card-footer"><a class="button secondary" href="${href(projectHref(project.id))}" aria-label="${buttonLabel} ${esc(project.name)}">${buttonLabel}</a></div>
      </article>`;
  }).join("")}</div>`;

  if (!group) return cards(shown);
  const grouped = projectGroups.map(() => []);
  for (const project of shown) grouped[projectGroup(model, project)].push(project);
  return projectGroups.map(([id, title], index) => grouped[index].length
    ? `<section class="project-group" aria-labelledby="project-group-${id}">
        <h2 id="project-group-${id}">${esc(t(title))}</h2>${cards(grouped[index])}
      </section>`
    : "",
  ).join("");
}

export function initProjects(model, { $ }) {
  const { t, projects, tracks, projectPlans, projectIndex } = model;
  const fields = { track: $("#project-track"), content: $("#project-contents"), q: $("#project-search") };
  for (const track of tracks) {
    if (projects.some((project) => project.track === track.id)) fields.track.add(new Option(track.name, track.id));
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
    $("#project-cards").innerHTML = renderProjectList(model, shown, { group: !query });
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
