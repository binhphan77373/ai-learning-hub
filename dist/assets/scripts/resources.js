import { matches, searchable, searchTerms } from "./search-utils.js";
import { readFilterQuery, readQuery, restoreControls, writeQuery } from "./url-state.js";

// These IDs are shared in links across both languages. The catalog retains its original labels.
export const resourceFilterIds = {
  origin: {
    "Nguồn ban đầu": "original",
    "Bổ sung": "additional",
    "Cần kiểm tra": "needs-review",
  },
  kind: {
    Benchmark: "benchmark",
    "Bài tập": "exercise",
    "Bài viết": "article",
    "Báo cáo": "report",
    "Công cụ": "tool",
    "Danh mục": "directory",
    Dataset: "dataset",
    Docs: "docs",
    "Ghi chú": "notes",
    "Hướng dẫn": "guide",
    "Khóa học": "course",
    "Liên kết": "link",
    "Model card": "model-card",
    Newsletter: "newsletter",
    Notebook: "notebook",
    Paper: "paper",
    Repo: "repository",
    "Sách": "book",
    "Tiêu chuẩn": "standard",
    "Tài liệu": "reference",
    Video: "video",
  },
};

export function curatedResources({ reading, sourceById }, track) {
  const ids = track
    ? reading.tracks[track]
    : Object.values(reading.stages).flatMap((pairs) => pairs.map(([id]) => id));
  return [...new Set(ids)].map((id) => sourceById.get(id));
}

export function renderResourceCards(model, page, notes) {
  const { esc, t, html, sourceUrl } = model;
  return page.length
      ? page
          .map((source) => {
            const needsReview = source.origin === "Cần kiểm tra";
            const label = needsReview ? t("Mở liên kết gốc") : t("Mở tài liệu");
            return `<article class="card">
        <span class="source-tag">${esc(t(source.kind))}</span>
        <h3>${esc(source.name)}</h3><p>${esc(notes?.get(source.id)?.note || source.note)}</p>
        <div class="card-footer"><a class="button secondary" href="${esc(sourceUrl(source.url))}" target="_blank" rel="noopener noreferrer">${label}</a></div>
      </article>`;
          })
          .join("")
      : html`<div class="empty"><h3>Không tìm thấy tài liệu</h3><p>Thử từ khóa hoặc bộ lọc khác.</p></div>`;
}

export function initResources(model, { $ }) {
  const { t, tracks, resources, guideReading, resourceIndex, english } = model;
  const guided = new Set([...guideReading.values()].flatMap((entries) => [...entries.keys()]));
  const fields = {
    scope: $("#resource-scope"),
    q: $("#resource-search"),
    track: $("#resource-track"),
    origin: $("#resource-origin"),
    kind: $("#resource-kind"),
  };
  for (const { id, name } of tracks) fields.track.add(new Option(name, id));
  const kinds = [...new Set(resources.map((source) => source.kind))];
  kinds.sort((first, second) => t(first).localeCompare(t(second), english ? "en" : "vi"));
  for (const kind of kinds) fields.kind.add(new Option(t(kind), resourceFilterIds.kind[kind]));

  const resourcePageSize = 24;
  const resourceCount = $("#resource-count");
  const resourcePagination = $("#resource-pagination");
  const resourcePages = $("#resource-pages");
  const resourcePrev = $("#resource-prev");
  const resourceNext = $("#resource-next");
  let resourcePage = 0;

  function renderResourcePagination(pageCount) {
    const current = resourcePage + 1;
    resourcePagination.hidden = pageCount <= 1;
    resourcePrev.disabled = current === 1;
    resourceNext.disabled = current >= pageCount;
    resourcePrev.dataset.resourcePage = current - 1;
    resourceNext.dataset.resourcePage = current + 1;

    const first = Math.max(2, Math.min(current - 1, pageCount - 4));
    const last = Math.min(pageCount - 1, Math.max(current + 1, 5));
    const items = [];
    let previous = 0;
    for (let page = 1; page <= pageCount; page++) {
      const visible = pageCount <= 7 || page === 1 || page === pageCount || (first <= page && page <= last);
      if (!visible) continue;
      if (page > previous + 1) items.push('<span class="library-page-gap" aria-hidden="true">…</span>');
      const selected = page === current;
      items.push(`<button class="button ${selected ? "primary" : "secondary"}" type="button"
        data-resource-page="${page}" aria-label="${t`Trang ${page}`}" aria-controls="resource-cards"${selected ? ' aria-current="page"' : ""}>${page}</button>`);
      previous = page;
    }
    resourcePages.innerHTML = items.join("");
  }

  function renderResources() {
    const terms = searchTerms(searchable($("#resource-search").value).trim());
    const index = terms.length ? resourceIndex() : null;
    const track = $("#resource-track").value;
    const kind = $("#resource-kind").value;
    const origin = $("#resource-origin").value;
    const scope = fields.scope.value;
    const curated = scope === "featured";
    const guideIds = guideReading.get(track);
    const collection = curated ? curatedResources(model, track) : resources;
    const requestedPage = readQuery().get("page");
    const shown = collection.filter(
      (source) =>
        (scope !== "guides" || (track ? guideIds.has(source.id) : guided.has(source.id))) &&
        (curated || !track || track === source.track || guideIds?.has(source.id)) &&
        (!kind || kind === resourceFilterIds.kind[source.kind]) &&
        (!origin || origin === resourceFilterIds.origin[source.origin]) &&
        (!index || matches(terms, index.get(source.id).text)),
    );
    const pageCount = Math.ceil(shown.length / resourcePageSize);
    const pageNumber = Number(requestedPage);
    resourcePage = Number.isSafeInteger(pageNumber) && pageNumber > 0
      ? Math.min(pageNumber, Math.max(pageCount, 1)) - 1
      : 0;
    const start = resourcePage * resourcePageSize;
    const page = shown.slice(start, start + resourcePageSize);
    const end = start + page.length;
    resourceCount.textContent = pageCount > 1
      ? t`Đang xem ${start + 1}–${end} trong ${shown.length} tài liệu`
      : t`${shown.length} tài liệu`;
    renderResourcePagination(pageCount);
    $("#resource-cards").innerHTML = renderResourceCards(model, page, curated ? guideIds : undefined);
  }

  for (const [name, field] of Object.entries(fields)) {
    field.addEventListener(name === "q" ? "input" : "change", () => {
      const updates = { [name]: field.value, page: "" };
      if (name === "origin" && field.value === resourceFilterIds.origin["Cần kiểm tra"]) {
        fields.scope.value = updates.scope = "all";
      }
      if (name === "scope" && field.value === "featured") updates.scope = "";
      writeQuery(updates, { replace: name === "q" });
      renderResources();
    });
  }
  resourcePagination.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-resource-page]");
    if (!button || button.disabled) return;
    const page = Number(button.dataset.resourcePage);
    if (page === resourcePage + 1) return;
    writeQuery({ page: page === 1 ? "" : page });
    renderResources();
    resourceCount.focus({ preventScroll: true });
    resourceCount.scrollIntoView({ block: "start", behavior: "instant" });
  });
  function read() {
    restoreControls(fields, readFilterQuery(resourceFilterIds));
    renderResources();
  }
  window.addEventListener("popstate", read);
  read();
}
