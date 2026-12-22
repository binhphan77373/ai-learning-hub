import { readdirSync, readFileSync } from "node:fs";
import { createArticleViews } from "../../dist/assets/scripts/article-views.js";
import { createMapViews } from "../../dist/assets/scripts/map-views.js";
import { createCatalogModel, createModel } from "../../dist/assets/scripts/model.js";
import { compactCatalogs } from "../../dist/assets/scripts/code-catalogs.js";
import {
  createEnglishRoutes, createRoutes, localizedHref, localizedSection, topicPath,
} from "../../dist/assets/scripts/routes.js";
import { engineeringCourse } from "../engineering.mjs";
import { source, version } from "./assets.mjs";

const contentFiles = {
  roadmap: ["roadmap", "ROADMAP"],
  guides: ["guides", "AI_GUIDES"],
  mapData: ["diagrams", "AI_MAPS"],
  knowledge: ["knowledge", "AI_KNOWLEDGE"],
  projectPlans: ["project-plans", "AI_PROJECT_PLANS"],
  reading: ["reading", "AI_READING"],
  trends: ["trends", "AI_TRENDS"],
  engineering: ["engineering-phases", "AI_ENGINEERING_PHASES"],
};
// Mỗi kho dự án có mã nguồn là một tệp code-*.js tự đăng ký vào window.AI_CODE_CATALOGS.
const codeFiles = readdirSync(new URL("assets/content/", source))
  .filter((file) => /^code-[\w-]+\.js$/.test(file)).map((file) => file.slice(0, -3));
const window = globalThis.window = {};
await import(new URL("assets/content/engineering-data.js", source));
await Promise.all([
  ...[...Object.values(contentFiles).map(([file]) => file), ...codeFiles, "ui-en", "content-en"]
    .map((file) => import(new URL(`assets/content/${file}.js`, source))),
  ...["locale", "icons"].map((file) => import(new URL(`assets/scripts/${file}.js`, source))),
]);
const data = {
  ...Object.fromEntries(Object.entries(contentFiles).map(([key, [, global]]) => [key, window[global]])),
  codeCatalogs: window.AI_CODE_CATALOGS.toSorted((left, right) => left.order - right.order),
};
const routes = createRoutes(data);
export const englishRoutes = createEnglishRoutes(routes);
const vietnamesePages = new Map([...routes].map(([path, route]) => [path, { path, route }]));
export const previewPath = "chuyen-nganh/audio/en";
const previewTarget = `en/${englishRoutes.paths.get("chuyen-nganh/audio")}`;

export function findAlias(path, english) {
  const destination = english ? englishRoutes.aliases.get(path) : path === previewPath ? previewTarget : undefined;
  if (!destination) return undefined;
  const route = english ? routes.get(path) : undefined;
  const section = route?.section;
  const legacyFragments = section ? [`#${section}`] : [];
  if (route?.topic?.legacy) legacyFragments.push(`#${route.id}-kien-thuc-${route.topic.legacy}`);
  return {
    destination,
    legacyFragments,
    fragment: section ? `#${localizedSection(route, true)}` : "",
  };
}

function splitCatalog({ roadmap, guides, mapData, projectPlans, reading, engineering }) {
  const { tracks, modules, resources, projects, paths } = roadmap;
  const moduleDetails = {};
  const projectDetails = {};
  const searchableModules = modules.map(({ prereq, result, ...module }) => {
    moduleDetails[module.id] = { prereq, result };
    return module;
  });
  const searchableProjects = projects.map(({ prereq, evals, refs, ...project }) => {
    projectDetails[project.id] = { prereq, evals, refs };
    return project;
  });
  // Tìm học phần và xuất bảng chỉ cần tên và URL của tài liệu.
  const metadata = {};
  const references = resources.map(({ id, name, url, ...fields }) => {
    metadata[id] = fields;
    return { id, name, url };
  });
  return {
    references: { tracks, resources: references },
    metadata,
    reading: {
      reading,
      guideReading: guides.guides.map(({ id, steps }) => [id, steps.flatMap((step) => step.reading)]),
    },
    catalog: { modules: searchableModules, projects: searchableProjects, projectPlans },
    details: {
      paths, mapData, moduleDetails, projectDetails,
      engineering: engineering.map(({ id, modules, project }) => ({ id, modules, project })),
      guides: { guides: guides.guides.map(({ id, outcome, project }) => ({ id, outcome, project })) },
    },
  };
}

function buildSearch({ knowledge, trends }, english, course) {
  return {
    lessons: course.flatMap((phase) => phase.lessons.map(({ id, name, alias }) => [id, name, alias, phase.name])),
    topics: Object.entries(knowledge).flatMap(([track, topics]) => topics.map((topic) => ({
      id: `${track}-${topic.id}`, name: topic.title, track, items: topic.items,
      href: localizedHref(`chuyen-nganh/${track}/${topicPath(topic, english)}/`, english),
    }))),
    trends: trends.map(({ id, track, name, summary, study }) => ({ id, track, name, summary, study })),
  };
}

function prepareLanguage(english) {
  const messages = english ? window.AI_UI_EN : undefined;
  const { text: t, html, localize } = window.AI_LOCALE.create(messages, english ? window.AI_CONTENT_EN : undefined);
  const catalog = localize(data);
  const model = createModel(catalog, createCatalogModel(catalog, { t, html, icons: window.AI_ICONS, english }));
  const languageCode = english ? "en" : "vi";
  const course = engineeringCourse(window.AI_ENGINEERING_SOURCE, catalog.engineering, english);
  const codes = compactCatalogs(catalog.codeCatalogs, { t });
  // Dùng chung tiêu đề với thư viện. Giữ tên gốc để tìm dự án ở cả hai ngôn ngữ.
  if (!english) {
    const library = JSON.parse(readFileSync(new URL("assets/docs/engineering-vi/library.json", source), "utf8"));
    const titles = new Map(library.projects.map(p => [p.id, p.title]));
    for (const item of codes.find(catalog => catalog.id === "ai-engineering").items) {
      if (!titles.has(item.work)) throw new Error("Thiếu tên dự án tiếng Việt cho " + item.work);
      item.originalTitle = item.name;
      item.name = titles.get(item.work);
    }
  }
  const assets = Object.entries({ ...splitCatalog(catalog), search: buildSearch(catalog, english, course), codes }).map(([name, data]) => {
    const script = `export default ${JSON.stringify(data)};\n`;
    return { name, path: `assets/content/${name}-${languageCode}-${version(script)}.js`, script };
  });
  return {
    english, messages, model, assets, articles: createArticleViews(model), maps: createMapViews(model),
    codeCatalogs: codes, course,
    pages: english ? englishRoutes.pages : vietnamesePages,
  };
}

export const languages = [prepareLanguage(false), prepareLanguage(true)];
