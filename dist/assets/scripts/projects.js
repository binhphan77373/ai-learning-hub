import { projectHref } from "./routes.js";
import { matches, rankMatches, searchable, searchTerms } from "./search-utils.js";
import { readFilterQuery, restoreControls, writeQuery } from "./url-state.js";

// Nơi đặt mã: owner/repo trên GitHub, hoặc tên miền kèm thư mục đầu (microsoft.github.io/autogen).
function codeHost(url) {
  const { hostname, pathname } = new URL(url);
  const [first, second] = pathname.split("/").filter(Boolean);
  return hostname === "github.com" ? `${first}/${second}` : `${hostname}/${first}`;
}

// Kho dự án AI Agent nối tiếp các nhóm dự án ở trên, nên tên nhóm là h2 và tên dự án là h3.
export function renderAgentCatalog({ esc, t }, { track, groups, domains, items }) {
  const domainName = new Map(domains.map(({ id, name }) => [id, name]));
  const label = t("Xem mã nguồn");
  // 136 thẻ nằm sẵn trong HTML nên giữ thẻ gọn: không xuống dòng thừa, không icon SVG lặp lại trên nút.
  const card = (item) => {
    const tags = [item.framework, item.stage && t(item.stage)].filter(Boolean)
      .map((tag) => `<span class="source-tag">${esc(tag)}</span>`).join("");
    return `<article class="card agent-card" id="agent-${item.id.toLowerCase()}">${
      tags ? `<div class="resource-tags">${tags}</div>` : ""}<h3>${esc(item.name)}</h3><p>${esc(item.note)}</p>` +
      `<div class="card-meta"><span class="lesson-id">${item.id}</span> · ${esc(domainName.get(item.domain))}</div>` +
      `<div class="card-footer"><a class="button secondary" href="${esc(item.url)}" target="_blank" rel="noopener noreferrer" ` +
      `aria-label="${esc(`${label}: ${item.name}`)}">${esc(label)}</a><span class="agent-host">${esc(codeHost(item.url))}</span></div></article>`;
  };
  const sections = groups.map(({ id, name, about }) => {
    const members = items.filter((item) => item.group === id);
    return `<section class="agent-group" aria-labelledby="agent-group-${id}">
        <h2 id="agent-group-${id}">${esc(name)} <span class="agent-group-count">${members.length}</span></h2>
        <p class="agent-group-about">${esc(about)}</p>
        <div class="card-grid">${members.map(card).join("")}</div>
      </section>`;
  }).join("");
  return `<div id="agent-projects" class="agent-catalog" data-track="${track}">${sections}</div>`;
}

// Mọi dự án trong kho thuộc chuyên ngành ở data-track và đều có mã nguồn, nên dùng chung bộ lọc với dự án ở trên:
// hiện khi chọn "Có mã mẫu", ẩn khi chọn "Có kế hoạch thực hành". Thẻ đã có trong HTML, bộ lọc chỉ ẩn hoặc hiện.
function agentCatalogFilter(root) {
  if (!root) return () => 0;
  const fields = ".resource-tags, h3, p, .card-meta, .agent-host";
  const groups = [...root.querySelectorAll(".agent-group")].map((section) => {
    const heading = section.querySelector("h2").firstChild.textContent;
    return {
      section,
      count: section.querySelector(".agent-group-count"),
      cards: [...section.querySelectorAll(".agent-card")].map((card) => ({
        card,
        text: searchable([heading, ...[...card.querySelectorAll(fields)].map((part) => part.textContent)].join(" ")),
      })),
    };
  });
  return ({ track, contents, query }) => {
    const included = (!track || track === root.dataset.track) && contents !== "plans";
    const terms = searchTerms(query);
    let total = 0;
    for (const { section, count, cards } of groups) {
      let visible = 0;
      for (const { card, text } of cards) {
        card.hidden = !(included && matches(terms, text));
        if (!card.hidden) visible++;
      }
      section.hidden = !visible;
      count.textContent = visible;
      total += visible;
    }
    root.hidden = !total;
    return total;
  };
}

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
  const cards = (items, level = 3) => `<div class="card-grid">${items.map((project) => {
    const track = trackById.get(project.track);
    const buttonLabel = t(projectGroups[projectGroup(model, project)][2]);
    return html`<article class="card">
        <div class="card-icon tone-${track.tone}">${icon(track.icon)}</div>
        <div class="card-meta"><span class="lesson-id">${project.id}</span> · ${esc(track.name)}</div>
        <h${level}>${esc(project.name)}</h${level}><p>${esc(project.deliver)}</p>
        <div class="card-meta">${esc(projectModuleSummary(project))}</div>
        <div class="card-footer"><a class="button secondary" href="${href(projectHref(project.id))}" aria-label="${buttonLabel} ${esc(project.name)}">${buttonLabel}</a></div>
      </article>`;
  }).join("")}</div>`;

  if (!group) return cards(shown, 2);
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
  const filterAgents = agentCatalogFilter($("#agent-projects"));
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
    const agentCount = filterAgents({ track: trackFilter, contents, query });
    $("#project-result-count").textContent = t`${shown.length + agentCount} dự án`;
    // Chỉ báo "không tìm thấy" khi cả kho dự án AI Agent bên dưới cũng không còn dự án nào.
    $("#project-cards").innerHTML = shown.length || !agentCount ? renderProjectList(model, shown, { group: !query }) : "";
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
