import { readFileSync } from "node:fs";
import { createArticleViews } from "../../src/scripts/guides/article-views.js";
import { createMapViews } from "../../src/scripts/maps/map-views.js";
import { createCatalogModel, createModel } from "../../src/scripts/core/model.js";
import { compactCatalogs } from "../../src/scripts/library/code-catalogs.js";
import {
  createEnglishRoutes,
  createRoutes,
  localizedHref,
  localizedSection,
  topicPath,
} from "../../src/scripts/core/routes.js";
import { engineeringCourse } from "./engineering.mjs";
import { prepareDiagrams } from "./diagram-files.mjs";
import { docsDir, sourceDir } from "../paths.mjs";
import { version } from "./assets.mjs";
import { studyFiles } from "./study-files.mjs";
import { contentFiles, siteFiles } from "../content/sources.mjs";

const window = (globalThis.window = {});
for (const file of siteFiles) {
  await import(new URL(file, sourceDir));
}
const data = {
  ...Object.fromEntries(Object.entries(contentFiles).map(([key, [, global]]) => [key, window[global]])),
  codeCatalogs: window.AI_CODE_CATALOGS.toSorted((left, right) => left.order - right.order),
};
const routes = createRoutes(data);
export const englishRoutes = createEnglishRoutes(routes);
// Đường dẫn kien-thuc-N cũ trùng hẳn nội dung trang chủ đề. Như bản tiếng Anh, chúng chỉ còn là trang chuyển hướng
// nhỏ thay vì hơn 400 bản sao đầy đủ.
export const vietnameseAliases = new Map(
  [...routes].filter(([, route]) => route.topic && route.canonical).map(([path, route]) => [path, route.canonical]),
);
const vietnamesePages = new Map(
  [...routes].filter(([path]) => !vietnameseAliases.has(path)).map(([path, route]) => [path, { path, route }]),
);
export const previewPath = "chuyen-nganh/audio/en";
const previewTarget = `en/${englishRoutes.paths.get("chuyen-nganh/audio")}`;

export function findAlias(path, english) {
  const destination = english
    ? englishRoutes.aliases.get(path)
    : path === previewPath
      ? previewTarget
      : vietnameseAliases.get(path);
  if (!destination) return undefined;
  const route = routes.get(path);
  const section = route?.section;
  const legacyFragments = section ? [`#${section}`] : [];
  if (section && english) legacyFragments.push(`#${localizedSection(route, true)}`);
  if (route?.topic?.legacy) legacyFragments.push(`#${route.id}-kien-thuc-${route.topic.legacy}`);
  return {
    destination,
    english: english || path === previewPath,
    legacyFragments,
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
      paths,
      mapData,
      moduleDetails,
      projectDetails,
      engineering: engineering.map(({ id, modules, project }) => ({ id, modules, project })),
      guides: { guides: guides.guides.map(({ id, outcome, project }) => ({ id, outcome, project })) },
    },
  };
}

function buildSearch({ knowledge, trends }, english, course) {
  return {
    lessons: course.flatMap((phase) => phase.lessons.map(({ id, name, alias }) => [id, name, alias, phase.name])),
    topics: Object.entries(knowledge).flatMap(([track, topics]) =>
      topics.map((topic) => ({
        id: `${track}-${topic.id}`,
        name: topic.title,
        track,
        items: topic.items,
        href: localizedHref(`chuyen-nganh/${track}/${topicPath(topic, english)}/`, english),
      })),
    ),
    trends: trends.map(({ id, track, name, summary, study }) => ({ id, track, name, summary, study })),
  };
}

function prepareLanguage(english) {
  const messages = english ? window.AI_UI_EN : undefined;
  const { text: t, html, localize } = window.AI_LOCALE.create(messages, english ? window.AI_CONTENT_EN : undefined);
  const files = new Map();
  if (studyFiles && !english) files.set(studyFiles.path, studyFiles.code);
  const localized = localize(data);
  const catalog = { ...localized, mapData: prepareDiagrams(localized, english, files) };
  const model = createModel(catalog, createCatalogModel(catalog, { t, html, icons: window.AI_ICONS, english }));
  const languageCode = english ? "en" : "vi";
  const course = engineeringCourse(window.AI_ENGINEERING_SOURCE, catalog.engineering, english);
  const codes = compactCatalogs(catalog.codeCatalogs, { t });
  // Dùng chung tiêu đề với thư viện. Giữ tên gốc để tìm dự án ở cả hai ngôn ngữ.
  if (!english) {
    const library = JSON.parse(readFileSync(new URL("engineering-vi/library.json", docsDir), "utf8"));
    const titles = new Map(library.projects.map((p) => [p.id, p.title]));
    for (const item of codes.find((catalog) => catalog.id === "ai-engineering").items) {
      if (!titles.has(item.work)) throw new Error("Thiếu tên dự án tiếng Việt cho " + item.work);
      item.originalTitle = item.name;
      item.name = titles.get(item.work);
    }
  }
  const assets = Object.entries({ ...splitCatalog(catalog), search: buildSearch(catalog, english, course), codes }).map(
    ([name, data]) => {
      const script = `export default ${JSON.stringify(data)};\n`;
      const path = `assets/content/${name}-${languageCode}-${version(script)}.js`;
      files.set(path, script);
      return { name, path };
    },
  );
  return {
    english,
    messages,
    model,
    assets,
    files,
    articles: createArticleViews(model),
    maps: createMapViews(model),
    codeCatalogs: codes,
    course,
    engineeringSource: window.AI_ENGINEERING_SOURCE,
    translateMarkup: window.AI_LOCALE.translateMarkup,
    pages: english ? englishRoutes.pages : vietnamesePages,
  };
}

export const languages = [prepareLanguage(false), prepareLanguage(true)];
