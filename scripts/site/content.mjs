import { mapPage } from "../../src/scripts/maps/map-views.js";
import { escapeHtml } from "../../src/scripts/core/model.js";
import { prepareModuleSearch, writeQuery } from "../../src/scripts/core/url-state.js";
import { renderPaths } from "../../src/scripts/planning/paths.js";
import { pathScopeField } from "../../src/scripts/planning/study-plan.js";
import { codeMatches, renderCodeCatalogs } from "../../src/scripts/library/code-catalogs.js";
import { renderProjectList } from "../../src/scripts/library/projects.js";
import { renderTableRows, renderTracks } from "../../src/scripts/planning/table.js";
import {
  renderResourceCards,
  resourceCountText,
  resourceFilterIds,
  resourcePageSize,
} from "../../src/scripts/library/resources.js";
import { renderEngineering } from "./engineering.mjs";
import { studyFiles } from "./study-files.mjs";

const pageNames = {
  planner: "Lộ trình của bạn",
  table: "Bảng học phần",
  paths: "Hướng học theo vai trò",
  engineering: "AI Engineering from Scratch",
  projects: "Dự án thực hành",
  trends: "Xu thế AI",
  resources: "Tài liệu học AI",
};

const summaries = {
  roadmap: "Blog lộ trình tự học AI tiếng Việt với sơ đồ lộ trình, hướng dẫn theo chuyên ngành và dự án thực hành.",
  planner: "Chọn mục tiêu để xem các học phần cần học, xếp theo thứ tự tiên quyết.",
  table: "Lọc theo chuyên ngành hoặc cấp độ. Tải kết quả hiện tại dưới dạng Excel hoặc CSV.",
  paths:
    "Chọn hướng học để xem các học phần trọng tâm và dự án gợi ý. Mở “Lập lộ trình” để xem thứ tự học đầy đủ, gồm cả các học phần tiên quyết.",
  projects:
    "Tìm theo mã, dữ liệu hoặc công cụ. Mở trang dự án để xem yêu cầu, tài liệu thực hành và các bước làm nếu đã có kế hoạch.",
  trends: "Khám phá các hướng AI qua khái niệm, bài thực hành và tài liệu gốc.",
  resources: "Lọc tài liệu theo chuyên ngành, nguồn hoặc loại. Chọn “Nên đọc trước” để xem danh sách gợi ý.",
};

export function pageContent(language, path, route, resourceApi = "") {
  const { model, articles } = language;
  const { t, html, guideById, trackById, projectById, trendById, moduleById, stages, projects } = model;
  const { view, id, section } = route;
  const topic = route.topic && model.knowledge[id].find((entry) => entry.id === route.topic.id);
  const slots = {};
  let title = t(pageNames[view] || "Lộ trình AI");
  let description = t(summaries[view] ?? "");

  if (view === "roadmap") {
    slots["route-overview"] = articles.renderRouteOverview();
    slots["guide-index"] = articles.renderGuideIndex();
  } else if (view === "foundation") {
    if (id) {
      const stage = stages.find((item) => item.id === id);
      title = stage.title;
      description = stage.result;
      slots.foundation = articles.renderFoundation(id);
    } else {
      title = t("Bắt đầu học");
      description = t("Đi qua các chặng nền tảng theo thứ tự để chuẩn bị cho hướng học chuyên sâu.");
      slots.foundation = articles.renderFoundationOverview();
    }
  } else if (view === "guide") {
    const guide = guideById.get(id);
    title = topic ? `${topic.title} · ${trackById.get(id).name}` : guide.title;
    description = topic
      ? `${t("Chủ đề")} ${title} · ${topic.items.slice(0, 3).join(". ")}`
      : trackById.get(id).description;
    slots.guide = topic ? articles.renderTopic(id, topic) : articles.renderGuide(id);
    if (section === `${id}-nghien-cuu`) title = t`Nghiên cứu chuyên sâu: ${trackById.get(id).name}`;
    if (section === `${id}-kien-thuc`) title = t`Bản đồ kiến thức: ${trackById.get(id).name}`;
  } else if (view === "project") {
    const project = projectById.get(id);
    title = `${id} · ${project.name}`;
    description = project.deliver;
    slots.project = articles.renderProjectPage(id);
  } else if (view === "trend") {
    const trend = trendById.get(id);
    title = trend.name;
    description = trend.summary;
    slots.trend = articles.renderTrendPage(id, section);
  } else if (view === "module") {
    const module = moduleById.get(id);
    title = `${id} · ${module.name}`;
    description = `${t("Học phần")} ${id} · ${trackById.get(module.track).name} · ${module.skills}`;
    slots.module = articles.renderModulePage(id);
  } else if (view === "paths") {
    slots["path-scope"] = pathScopeField(model, "full", { disabled: true });
    slots.paths = renderPaths(model);
  } else if (view === "maps") {
    const page = mapPage(model, path);
    title = page.title;
    description = page.description;
    slots["map-mode"] = page.mode;
    slots["map-content"] = language.maps.renderPanel(page);
  } else if (view === "engineering") {
    description = t(
      "Tự viết mã, chạy thử và đánh giá các hệ thống AI, từ mô hình học máy đến ứng dụng LLM và AI agent.",
    );
    slots.engineering = renderEngineering(model, language.course, language.engineeringSource);
  } else if (view === "table") {
    slots["table-search"] = `<script>(${prepareModuleSearch})(${writeQuery})</script>`;
    slots["table-tracks"] = renderTracks(model);
    slots["table-count"] = t`${model.modules.length} học phần`;
    slots["table-rows"] = renderTableRows(model, model.modules);
  } else if (view === "projects") {
    const { codeCatalogs } = language;
    const codeTotal = codeCatalogs.reduce((total, { items }) => total + items.length, 0);
    const projectTracks = new Set(codeCatalogs.flatMap(({ groups }) => groups.flatMap(({ tracks }) => tracks)));
    for (const project of projects) projectTracks.add(project.track);
    slots["project-tracks"] = model.optionList(model.tracks.filter((track) => projectTracks.has(track.id)));
    slots["project-count"] = t`${projects.length + codeTotal} dự án`;
    slots.projects = renderProjectList(model, projects);
    const codeLinks = codeCatalogs
      .map(
        ({ id, short, items }) =>
          `<a href="${model.href(`du-an/?catalog=${id}`)}" data-code-catalog="${id}">${escapeHtml(short)}</a> (${items.length})`,
      )
      .join(", ");
    slots["code-link"] = html`Kèm ${codeTotal} dự án có mã nguồn từ các kho: ${codeLinks}`;
    slots["code-catalogs"] =
      `<div id="code-catalogs" class="code-catalogs" data-total="${codeTotal}">${renderCodeCatalogs(
        model,
        codeMatches(codeCatalogs),
      )}</div>`;
  } else if (view === "trends") {
    const { feature, cards } = articles.renderTrends();
    slots["trends-feature"] = feature;
    slots["trend-cards"] = cards;
  } else if (view === "resources") {
    const { resources } = model;
    const kinds = [...new Set(resources.map((source) => source.kind))];
    kinds.sort((a, b) => t(a).localeCompare(t(b), model.english ? "en" : "vi"));
    slots["resource-tracks"] = model.optionList(model.tracks);
    slots["resource-kinds"] = model.optionList(
      kinds.map((kind) => ({ id: resourceFilterIds.kind[kind], name: t(kind) })),
    );
    slots["resource-api"] = escapeHtml(resourceApi);
    slots["study-files"] = studyFiles
      ? `<button type="button" id="study-files" class="button secondary" aria-haspopup="dialog"
          data-study-module="${model.english ? "../" : ""}${studyFiles.path}">${model.english ? "My files" : "Tài liệu của tôi"}</button>`
      : "";
    slots["resource-count"] = resourceCountText(t, resources.length);
    slots.resources = renderResourceCards(model, resources.slice(0, resourcePageSize));
  }

  slots.loading = html`
    <p data-view-loading role="status" hidden>Đang tải dữ liệu…</p>
    <noscript><p>Bật JavaScript để dùng công cụ trên trang này.</p></noscript>`;
  return { title, description, slots };
}
