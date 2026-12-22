import { createArticleViews } from "../guides/article-views.js";
import { projectHref } from "../core/routes.js";

export function createDetail(model, { $, openSearch }) {
  const {
    t,
    esc,
    html,
    href,
    projectById,
    trackById,
    moduleById,
    prerequisiteLinks,
    detailList,
    projectModuleSummary,
  } = model;
  const { projectOutcomes, projectSources, renderModule } = createArticleViews(model);

  const dialog = $("#details");
  const detailLabel = $("#detail-label");
  const detailContent = $("#detail-content");
  const detailBack = $("#detail-back");
  const detailHistory = [];
  let detailFromSearch = false;

  function renderDetail(label, content, scrollTop = 0, focusModule) {
    detailLabel.textContent = label;
    detailContent.innerHTML = content;
    detailBack.hidden = !detailHistory.length && !detailFromSearch;
    detailBack.textContent = detailHistory.length ? t("Quay lại chi tiết trước") : t("Về kết quả tìm kiếm");
    if (!dialog.open) dialog.showModal();
    detailContent.scrollTop = scrollTop;
    const heading = detailContent.querySelector("h2");
    heading.tabIndex = -1;
    const previous = focusModule && detailContent.querySelector(`[data-module="${focusModule}"]`);
    (previous || heading).focus({ preventScroll: true });
  }

  function showDetail(label, content, { fromSearch = false, trigger } = {}) {
    if (dialog.open) {
      detailHistory.push({
        label: detailLabel.textContent,
        content: detailContent.innerHTML,
        scrollTop: detailContent.scrollTop,
        focusModule: trigger?.dataset.module,
      });
    } else {
      detailHistory.length = 0;
      detailFromSearch = fromSearch;
    }
    renderDetail(label, content);
  }
  function showProject(id, options) {
    const project = projectById.get(id);
    const fields = [
      [
        t("Học phần yêu cầu trực tiếp"),
        `<p>${esc(projectModuleSummary(project))}</p>${prerequisiteLinks(project.prereq, t("Có thể bắt đầu ngay."))}`,
      ],
      [t("Dữ liệu hoặc môi trường"), esc(project.data)],
      ...projectOutcomes(project),
    ];
    showDetail(
      t`Dự án · ${trackById.get(project.track).name}`,
      html`
      <h2 id="detail-title">${esc(project.name)}</h2>
      <div class="detail-map"><a class="button primary" href="${href(projectHref(id))}" data-close-detail>Mở trang dự án</a></div>
      ${detailList(fields)}
      ${projectSources(project)}
    `,
      options,
    );
  }

  function showModule(id, options) {
    const module = moduleById.get(id);
    showDetail(`${id} · ${trackById.get(module.track).name}`, renderModule(id), options);
  }

  detailBack.addEventListener("click", () => {
    const previous = detailHistory.pop();
    if (previous) renderDetail(previous.label, previous.content, previous.scrollTop, previous.focusModule);
    else if (detailFromSearch) openSearch(true);
  });
  return { showModule, showProject };
}
