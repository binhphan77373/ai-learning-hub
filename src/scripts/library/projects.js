import { createCodeCatalogs } from "./code-catalogs.js";
import { projectHref } from "../core/routes.js";
import { rankMatches, searchable } from "../search/search-utils.js";
import { readFilterQuery, restoreControls, writeQuery } from "../core/url-state.js";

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
  // Thẻ nằm dưới tiêu đề nhóm h2; khi tìm kiếm, danh sách không chia nhóm nên thẻ dùng h2.
  const cards = (items, level = 3) =>
    `<div class="card-grid">${items
      .map((project) => {
        const track = trackById.get(project.track);
        const buttonLabel = t(projectGroups[projectGroup(model, project)][2]);
        return html`<article class="card">
        <div class="card-icon tone-${track.tone}">${icon(track.icon)}</div>
        <div class="card-meta"><span class="lesson-id">${project.id}</span> · ${esc(track.name)}</div>
        <h${level}>${esc(project.name)}</h${level}><p>${esc(project.deliver)}</p>
        <div class="card-meta">${esc(projectModuleSummary(project))}</div>
        <div class="card-footer"><a class="button secondary" href="${href(projectHref(project.id))}" aria-label="${buttonLabel} ${esc(project.name)}">${buttonLabel}</a></div>
      </article>`;
      })
      .join("")}</div>`;

  if (!group) return cards(shown, 2);
  const grouped = projectGroups.map(() => []);
  for (const project of shown) grouped[projectGroup(model, project)].push(project);
  return projectGroups
    .map(([id, title], index) =>
      grouped[index].length
        ? `<section class="project-group" aria-labelledby="project-group-${id}">
        <h2 id="project-group-${id}">${esc(t(title))}</h2>${cards(grouped[index])}
      </section>`
        : "",
    )
    .join("");
}

export function initProjects(model, { $, siteRoot, isPlainClick }) {
  const { t, projects, projectPlans, projectIndex } = model;
  const fields = { track: $("#project-track"), content: $("#project-contents"), q: $("#project-search") };
  const codeRoot = $("#code-catalogs");
  const codes = codeRoot && createCodeCatalogs(model, { siteRoot }, codeRoot);
  let sequence = 0;
  // Giữ nguyên các thẻ khi chỉ thay đổi kho đang xem.
  let projectMarkup;
  const paintProjects = (markup) => {
    if (markup === projectMarkup) return;
    $("#project-cards").innerHTML = markup;
    projectMarkup = markup;
  };
  async function renderProjects(catalog) {
    const run = ++sequence;
    const trackFilter = $("#project-track").value;
    const contents = $("#project-contents").value;
    const query = searchable($("#project-search").value).trim();
    const available = projects.filter((project) => {
      const meetsContents = !contents || (contents === "plans" ? projectPlans[project.id] : project.examples.length);
      return (!trackFilter || project.track === trackFilter) && meetsContents;
    });
    const shown = query ? rankMatches(available, projectIndex(), query).items : available;
    const state = { track: trackFilter, contents, query };
    // Nếu phải chờ tải dữ liệu các kho thì vẽ ngay các dự án của trang, phần kho vẽ sau.
    const early = Boolean(codes && !codes.ready(state) && shown.length);
    if (early) paintProjects(renderProjectList(model, shown, { group: !query }));
    // Kết quả của lần lọc cũ hơn thì bỏ.
    const [codeCount, paintCodes] = codes ? await codes.prepare(state) : [0, () => {}];
    if (run !== sequence) return;
    paintCodes();
    // Vùng aria-live: chỉ đổi khi số thật sự đổi để trình đọc màn hình không đọc lại.
    const countText = t`${shown.length + codeCount} dự án`;
    const count = $("#project-result-count");
    if (count.textContent !== countText) count.textContent = countText;
    // Chỉ báo "không tìm thấy" khi các kho mã nguồn bên dưới cũng không còn dự án nào.
    if (!early) paintProjects(shown.length || !codeCount ? renderProjectList(model, shown, { group: !query }) : "");
    codeRoot?.querySelector(".is-target")?.classList.remove("is-target");
    const target = catalog && document.getElementById("catalog-" + catalog);
    if (target) {
      target.classList.add("is-target");
      target.tabIndex = -1;
      target.focus({ preventScroll: true });
      target.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }

  for (const [name, field] of Object.entries(fields)) {
    if (codes) field.addEventListener("focus", codes.preload, { once: true });
    field.addEventListener(name === "q" ? "input" : "change", () => {
      writeQuery({ [name]: field.value, catalog: "" }, { replace: name === "q" });
      renderProjects();
    });
  }
  function read() {
    const params = readFilterQuery();
    restoreControls(fields, params);
    renderProjects(params.get("catalog"));
  }
  for (const link of document.querySelectorAll("[data-code-catalog]")) {
    link.addEventListener("click", (event) => {
      if (!isPlainClick(event)) return;
      event.preventDefault();
      writeQuery({ catalog: link.dataset.codeCatalog, track: "", content: "", q: "" });
      read();
    });
  }
  window.addEventListener("popstate", read);
  // Danh sách mặc định đã có trong HTML, giữ nguyên thẻ đang được đọc hoặc lấy nét.
  if (location.search) read();
}
