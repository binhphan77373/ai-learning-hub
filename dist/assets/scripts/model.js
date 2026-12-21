import { searchIndex } from "./search-utils.js";
import { localizedHref, moduleHref } from "./routes.js";

export const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);

export const levels = { "Nền tảng": "foundation", "Trung cấp": "intermediate", "Nâng cao": "advanced" };

export const optionList = (options, selected) => options.map(({ id, name }) =>
  `<option value="${escapeHtml(id)}"${selected === id ? " selected" : ""}>${escapeHtml(name)}</option>`,
).join("");

const byId = (items) => new Map(items.map((item) => [item.id, item]));

export function createCatalogModel({ roadmap, projectPlans }, { t, html, icons, english }) {
  const { tracks, modules, resources, projects } = roadmap;
  const trackById = byId(tracks);
  const sourceById = byId(resources);

  const esc = escapeHtml;
  const href = (path) => localizedHref(path, english);
  const svgIcon = (name) => `<svg viewBox="0 0 24 24" focusable="false">${icons[name] ?? ""}</svg>`;
  const icon = (name) => `<span data-icon="${esc(name)}" aria-hidden="true">${svgIcon(name)}</span>`;
  const sourceUrl = (url) => english && url.startsWith("assets/") ? `../${url}` : url;
  const sourceAnchor = (source) => `<a href="${esc(sourceUrl(source.url))}" target="_blank" rel="noopener noreferrer">${esc(source.name)}</a>`;
  const moduleIndex = searchIndex(modules, (module) => [
    module.id, module.name, module.track, trackById.get(module.track).name, module.skills, module.tools, module.practice,
    ...module.refs.map((id) => sourceById.get(id).name),
  ].join(" "));
  const resourceIndex = searchIndex(resources, (source) => [
    source.name, ...(source.aliases ?? []), source.note, t(source.kind), source.url, source.track, trackById.get(source.track).name,
  ].join(" "));
  const projectIndex = searchIndex(projects, (project) => [
    project.id, project.name, project.track, trackById.get(project.track).name, project.data, project.deliver,
    ...Object.values(projectPlans[project.id] ?? {}),
    ...project.examples.map((id) => sourceById.get(id).name),
  ].join(" "));

  return {
    t, html, esc, english, href, icon, svgIcon, levels, optionList, sourceUrl, sourceAnchor,
    tracks, modules, resources, projects, projectPlans, trackById, sourceById,
    moduleIndex, resourceIndex, projectIndex,
  };
}

export function createModel(data, catalog) {
  const { roadmap, guides, mapData, knowledge = {}, trends = [], reading, engineering } = data;
  const { modules, projects, paths } = roadmap;
  const { tracks, esc, t, href, sourceById, sourceAnchor } = catalog;
  const moduleById = byId(modules);
  const projectById = byId(projects);
  const pathById = byId(paths);
  const guideById = byId(guides.guides);
  const trendById = byId(trends);
  const modulesByTrack = new Map(tracks.map(({ id }) => [id, []]));
  const dependentsById = new Map(modules.map(({ id }) => [id, []]));
  for (const module of modules) {
    modulesByTrack.get(module.track).push(module);
    for (const id of module.prereq) dependentsById.get(id).push(module);
  }
  const stages = mapData.stages.map((stage) => ({
    ...stage,
    modules: stage.modules.split(" ").map((id) => moduleById.get(id)),
  }));
  const coreRoute = stages.flatMap((stage) => stage.modules);
  const coreIds = new Set(coreRoute.map(({ id }) => id));
  const stageIndex = new Map(
    stages.flatMap((stage, index) => stage.modules.map(({ id }) => [id, index])),
  );
  const guideReading = new Map(guides.guides.map(({ id, steps }) => [
    id, new Map(steps.flatMap(({ reading }) => reading).map((entry) => [entry.id, entry])),
  ]));

  const detailList = (fields) => `<dl class="detail-list">${fields
    .map(([term, definition]) => `<div><dt>${term}</dt><dd>${definition}</dd></div>`).join("")}</dl>`;
  // Cấp tiêu đề theo ngữ cảnh: h3 dưới tiêu đề h2 của hộp thoại, h2 dưới tiêu đề h1 của trang riêng.
  const sourceLinks = (ids, title = t("Tài liệu học"), level = 3) =>
    `<div class="detail-resources"><h${level}>${esc(title)}</h${level}><ul>${ids.map((id) => {
      const source = sourceById.get(id);
      return `<li>${sourceAnchor(source)}. ${esc(source.note)}</li>`;
    }).join("")}</ul></div>`;
  const prerequisiteLinks = (ids, empty) => ids.length
    ? `<div class="detail-links">${ids.map((id) =>
        `<a data-module="${id}" href="${href(moduleHref(id))}">${id} · ${esc(moduleById.get(id).name)}</a>`,
      ).join("")}</div>`
    : esc(empty);

  function withPrerequisites(ids) {
    const required = new Set();
    const add = (id) => {
      if (required.has(id)) return;
      moduleById.get(id).prereq.forEach(add);
      required.add(id);
    };
    ids.forEach(add);
    return [...required].map((id) => moduleById.get(id));
  }

  const projectModuleSummary = ({ prereq }) =>
    t`${prereq.length} học phần trực tiếp · ${withPrerequisites(prereq).length} tính cả tiên quyết`;

  const pathModules = (path) => path.id === "core"
    ? coreRoute
    : withPrerequisites(path.goals.concat(projectById.get(path.project).prereq));

  function pathSummary(path) {
    const route = pathModules(path);
    return {
      route,
      project: projectById.get(path.project),
      extra: route.filter((module) => !coreIds.has(module.id)),
    };
  }

  return {
    ...catalog, engineering,
    detailList, sourceLinks, prerequisiteLinks, withPrerequisites, projectModuleSummary, pathModules, pathSummary,
    modules, projects, paths, guides, guideReading, reading, mapData, knowledge, trends,
    moduleById, projectById, pathById, guideById, trendById, modulesByTrack, dependentsById,
    stages, coreIds, stageIndex,
  };
}
