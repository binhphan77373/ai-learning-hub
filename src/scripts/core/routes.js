export const sections = {
  "": "roadmap",
  "bat-dau": "foundation",
  "ke-hoach": "planner",
  "so-do": "maps",
  "huong-hoc": "paths",
  "ai-engineering": "engineering",
  "du-an": "projects",
  "tai-lieu": "resources",
  "bang-hoc": "table",
  "xu-the": "trends",
};

// Đường dẫn tính từ app.js, dùng chung cho import động và modulepreload khi dựng trang.
export const viewModules = {
  engineering: { file: "engineering/engineering.js", init: "initEngineering" },
  planner: { file: "planning/planner.js", init: "initPlannerView" },
  maps: { file: "maps/maps.js", init: "initMaps" },
  projects: { file: "library/projects.js", init: "initProjects" },
  resources: { file: "library/resources.js", init: "initResources" },
  table: { file: "planning/table.js", init: "initTable" },
};
export const interactiveViews = new Set(Object.keys(viewModules));
export const topicPath = (topic, english) => `kien-thuc/${english ? topic.englishId : topic.id}`;
export const projectHref = (id) => `du-an/${id}/`;
export const codeExerciseHref = (id) => `du-an/?q=${encodeURIComponent(id)}`;
export const diagramFile = (id, english, extension = "html") =>
  `assets/docs/${id.toLowerCase()}-${english ? "en" : "vi"}.${extension}`;
export const moduleHref = (id) => `hoc-phan/${id}/`;

const sectionViews = {
  "bat-dau": "foundation",
  "so-do": "maps",
  "chuyen-nganh": "guide",
  "du-an": "project",
  "hoc-phan": "module",
  "xu-the": "trend",
};

const englishRoots = {
  "bat-dau": "start",
  "ke-hoach": "study-plan",
  "so-do": "diagrams",
  "huong-hoc": "study-paths",
  "du-an": "projects",
  "tai-lieu": "resources",
  "bang-hoc": "modules",
  "hoc-phan": "module",
  "chuyen-nganh": "specializations",
  "xu-the": "trends",
};
const englishStages = {
  "nhap-mon": "introduction",
  "python-du-lieu-toan": "python-data-and-math",
  "van-hanh": "deployment-and-operations",
};
const englishMapModes = {
  "tong-quan": "overview",
  "tien-quyet": "prerequisites",
  "chang-nen-tang": "foundation-stages",
  "dong-thoi-gian": "timeline",
  "quy-trinh": "workflows",
};
const vietnameseMapModes = Object.fromEntries(Object.entries(englishMapModes).map(([key, value]) => [value, key]));
const englishGuideSections = { "kien-thuc": "knowledge", "nghien-cuu": "research" };
const englishTrendSections = { "thuc-hanh": "practice", "hoc-phan": "modules", "tai-lieu": "resources" };

const mapped = (names, key) => (Object.hasOwn(names, key) ? names[key] : key);

export function localizedHref(href, english) {
  if (!english) return href;
  const suffixIndex = href.search(/[?#]/);
  const path = suffixIndex < 0 ? href : href.slice(0, suffixIndex);
  const suffix = suffixIndex < 0 ? "" : href.slice(suffixIndex);
  const parts = path.split("/");
  const [root, second, third, fourth] = parts;
  if (!Object.hasOwn(englishRoots, root)) return href;
  parts[0] = englishRoots[root];
  if (root === "bat-dau" && second) parts[1] = mapped(englishStages, second);
  if (root === "so-do" && second) {
    parts[1] = mapped(englishMapModes, second);
    if (second === "tien-quyet" && fourth === "chuoi") parts[3] = "chain";
  }
  if (root === "chuyen-nganh" && third) parts[2] = mapped(englishGuideSections, third);
  if (root === "xu-the") {
    if (second === "tai-nguyen-ai-engineering") parts[1] = "ai-engineering-resources";
    if (third) parts[2] = mapped(englishTrendSections, third).replace(/^phan-(\d+)$/, "part-$1");
  }
  return parts.join("/") + suffix;
}

export function vietnameseMapPath(path) {
  const parts = path.split("/");
  if (parts[0] !== englishRoots["so-do"]) return path;
  parts[0] = "so-do";
  if (parts[1]) parts[1] = mapped(vietnameseMapModes, parts[1]);
  if (parts[1] === "tien-quyet" && parts[3] === "chain") parts[3] = "chuoi";
  return parts.join("/");
}

// Một sơ đồ có thể được mở từ tab mặc định, URL cũ hoặc liên kết đã mở cả chuỗi.
export function mapRoute(path, mapData) {
  const [, tab = "tong-quan", id, detail] = path.split("/");
  const mode = tab === "dong-thoi-gian" ? "chang-nen-tang" : tab;
  const selection = id ?? (mode === "tien-quyet" ? "RA02" : mode === "quy-trinh" ? mapData.flows[0].id : undefined);
  const canonical = mode === "tong-quan" && !selection ? "so-do" : `so-do/${mode}${selection ? `/${selection}` : ""}`;
  return { mode, selection, canonical, expanded: detail === "chuoi" };
}

export const guideSectionId = (id, section, english) =>
  `${id}-${english ? mapped(englishGuideSections, section) : section}`;

export function localizedSection({ view, id, section, topic }, english) {
  if (!section || !english) return section;
  if (view === "trend") return localizedHref(section, true);
  if (topic) return `${id}-${topic.englishId}`;
  return guideSectionId(id, section.slice(id.length + 1), true);
}

export function routePath(pathname) {
  return pathname.replace(/(?:^|\/)index\.html$|\/$/g, "");
}

export function routeView(route) {
  const [section] = route.split("/");
  const views = route === section ? sections : sectionViews;
  return Object.hasOwn(views, section) ? views[section] : undefined;
}

export function legacyPath(hash) {
  const route = routePath(hash.slice(1));
  if (!/^[\w-]+(?:\/[\w-]+)*$/.test(route)) return undefined;
  if (route === "lo-trinh") return "";
  if (route === "planner") return "ke-hoach";
  const project = /^du-an\/([\w-]+)$/.exec(route);
  if (project) return routePath(projectHref(project[1].toUpperCase()));
  return routeView(route) ? route : undefined;
}

export function createRoutes({ roadmap, guides, mapData, knowledge, trends }) {
  const { modules, paths, projects, tracks } = roadmap;
  const routes = new Map();
  const add = (path, options = {}) => {
    const view = routeView(path);
    if (!view || (path && !/^[\w-]+(?:\/[\w-]+)*$/.test(path))) {
      throw new Error(`Đường dẫn không hợp lệ: ${path}`);
    }
    if (routes.has(path)) throw new Error(`Đường dẫn bị trùng: ${path}`);
    if (view === "maps") {
      const { canonical } = mapRoute(path, mapData);
      if (canonical !== path) options.canonical = canonical;
    }
    routes.set(path, { view, ...options });
  };
  for (const path of Object.keys(sections)) add(path);
  for (const { id } of mapData.stages) {
    add(`bat-dau/${id}`, { id });
  }
  for (const mode of ["tong-quan", "tien-quyet", "chang-nen-tang", "dong-thoi-gian", "quy-trinh"]) {
    add(`so-do/${mode}`);
  }
  for (const { id } of paths) add(`so-do/tong-quan/${id}`);
  for (const { id } of modules) {
    add(`so-do/tien-quyet/${id}`);
    add(`so-do/tien-quyet/${id}/chuoi`);
    add(routePath(moduleHref(id)), { id });
  }
  for (const { id } of mapData.flows) add(`so-do/quy-trinh/${id}`);
  for (const { id } of projects) add(routePath(projectHref(id)), { id });
  for (const { id } of tracks) {
    const path = `chuyen-nganh/${id}`;
    add(path, { id });
    add(`${path}/kien-thuc`, { id, section: `${id}-kien-thuc`, canonical: path });
    if (guides.research[id]) {
      add(`${path}/nghien-cuu`, { id, section: `${id}-nghien-cuu`, canonical: path });
    }
    for (const topic of knowledge[id] ?? []) {
      const canonical = `${path}/${topicPath(topic)}`;
      const options = { id, section: `${id}-${topic.id}`, topic };
      add(canonical, options);
      if (topic.legacy) add(`${path}/kien-thuc-${topic.legacy}`, { ...options, canonical });
    }
  }
  for (const { id, study } of trends) {
    const path = `xu-the/${id}`;
    add(path, { id });
    const sections = [...study.map((_, index) => `phan-${index + 1}`), "thuc-hanh", "hoc-phan", "tai-lieu"];
    for (const key of sections) add(`${path}/${key}`, { id, section: `${path}/${key}`, canonical: path });
  }
  return routes;
}

export function createEnglishRoutes(routes) {
  const pages = new Map();
  const aliases = new Map();
  const paths = new Map();
  for (const [path, route] of routes) {
    const englishPath = localizedHref(
      route.topic ? `chuyen-nganh/${route.id}/${topicPath(route.topic, true)}` : path,
      true,
    );
    if (englishPath && !/^[\w-]+(?:\/[\w-]+)*$/.test(englishPath)) {
      throw new Error(`Đường dẫn tiếng Anh không hợp lệ: ${englishPath}`);
    }
    paths.set(path, englishPath);
    if (path !== englishPath) aliases.set(path, englishPath);
    if (route.topic && route.canonical) continue;
    if (pages.has(englishPath)) throw new Error(`Đường dẫn tiếng Anh bị trùng: ${englishPath}`);
    pages.set(englishPath, { path, route });
  }
  for (const [path, target] of aliases) {
    if (pages.has(path) || !pages.has(target)) {
      throw new Error(`Chuyển hướng tiếng Anh không hợp lệ: ${path} → ${target}`);
    }
  }
  return { pages, aliases, paths };
}
