import { matches, searchable, searchTerms } from "../search/search-utils.js";
import { initResourceUploads } from "./resource-uploads.js";
import { readFilterQuery, readQuery, restoreControls, writeQuery } from "../core/url-state.js";

export const resourcePageSize = 24;

// Preserve reading order for catalog entries. Uploads also have a time within the day.
export function sortResources(items, order) {
  if (order !== "newest" && order !== "oldest") return items;
  const direction = order === "newest" ? -1 : 1;
  return items
    .slice()
    .sort((a, b) => direction * (a.addedOn.localeCompare(b.addedOn) || (a.uploadedAt ?? 0) - (b.uploadedAt ?? 0)));
}

// These IDs are shared in links across both languages. The catalog retains its original labels.
export const resourceFilterIds = {
  origin: {
    "Nguồn ban đầu": "original",
    "Bổ sung": "additional",
    "Cộng đồng": "community",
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
    Sách: "book",
    "Tiêu chuẩn": "standard",
    "Tài liệu": "reference",
    Video: "video",
  },
};

function curatedResources({ reading, sourceById }, track) {
  const ids = track ? reading.tracks[track] : Object.values(reading.stages).flatMap((pairs) => pairs.map(([id]) => id));
  return [...new Set(ids)].map((id) => sourceById.get(id));
}

export function resourceCountText(t, total, start = 0) {
  return total > resourcePageSize
    ? t`Đang xem ${start + 1}–${Math.min(start + resourcePageSize, total)} trong ${total} tài liệu`
    : t`${total} tài liệu`;
}

export function renderResourceCards(model, page, notes) {
  const { esc, t, sourceUrl, english } = model;
  const dateFormat = new Intl.DateTimeFormat(english ? "en-GB" : "vi-VN", {
    day: "2-digit",
    month: english ? "short" : "2-digit",
    year: "numeric",
    timeZone: "UTC",
  });
  return page
    .map((source) => {
      const date = dateFormat.format(new Date(source.addedOn));
      const upload = source.origin === "Cộng đồng";
      const label = upload ? t("Tải xuống") : t("Mở tài liệu");
      const description = notes?.get(source.id)?.note || source.note;
      return `<article class="card">
      <div class="resource-tags">
        <span class="source-tag">${esc(t(upload ? source.origin : source.kind))}</span>
        <time datetime="${esc(source.addedOn)}">${esc(t`Thêm ngày ${date}`)}</time>
      </div>
      <h2>${esc(source.name)}</h2>
      ${upload ? `<div class="card-meta">${esc(source.info)}</div>` : ""}
      ${description ? `<p>${esc(description)}</p>` : ""}
      <div class="card-footer"><a class="button secondary" href="${esc(sourceUrl(source.url))}" ${upload ? "download" : 'target="_blank"'}
        rel="noopener noreferrer" aria-label="${esc(`${label} ${source.name}`)}">${esc(label)}</a></div>
    </article>`;
    })
    .join("");
}

export function initResources(model, { $ }) {
  const { t, resources, guideReading, resourceIndex } = model;
  const personal = $("#study-files");
  personal?.addEventListener("click", async () => {
    personal.disabled = true;
    try {
      const { openStudyFiles } = await import(new URL(personal.dataset.studyModule, document.baseURI).href);
      openStudyFiles(model.english);
    } catch {
      alert(
        model.english ? "Could not load your files. Please try again." : "Chưa mở được tài liệu. Vui lòng thử lại.",
      );
    } finally {
      personal.disabled = false;
    }
  });
  const guided = new Set([...guideReading.values()].flatMap((entries) => [...entries.keys()]));
  const scopeField = $("#resource-scope");
  const fields = {
    q: $("#resource-search"),
    track: $("#resource-track"),
    origin: $("#resource-origin"),
    kind: $("#resource-kind"),
    sort: $("#resource-sort"),
  };
  const resourceCount = $("#resource-count");
  const resourceCards = $("#resource-cards");
  const resourceEmpty = $("#resource-empty");
  const reset = $("#clear-resource-filters");
  const showAll = $("#resource-show-all");
  const resourcePagination = $("#resource-pagination");
  const resourcePages = $("#resource-pages");
  const resourceJump = $("#resource-page-jump");
  const resourcePrev = $("#resource-prev");
  const resourceNext = $("#resource-next");
  let library = resources;
  let waitingForUploads = Boolean($("#resource-upload").dataset.api);
  let shown = [];
  let notes;
  let currentPage = 1;

  function renderResourcePagination(pageCount) {
    resourcePagination.hidden = pageCount <= 1;
    if (resourcePagination.hidden) return;
    resourcePrev.disabled = currentPage === 1;
    resourceNext.disabled = currentPage === pageCount;
    resourcePrev.dataset.resourcePage = currentPage - 1;
    resourceNext.dataset.resourcePage = currentPage + 1;
    if (resourceJump.options.length !== pageCount) {
      resourceJump.options.length = 0;
      for (let page = 1; page <= pageCount; page++) {
        resourceJump.add(new Option(`${page} / ${pageCount}`, page));
      }
    }
    resourceJump.value = String(currentPage);

    const first = Math.max(2, Math.min(currentPage - 1, pageCount - 4));
    const last = Math.min(pageCount - 1, Math.max(currentPage + 1, 5));
    const items = [];
    let previous = 0;
    for (let page = 1; page <= pageCount; page++) {
      const visible = pageCount <= 7 || page === 1 || page === pageCount || (first <= page && page <= last);
      if (!visible) continue;
      if (page > previous + 1) items.push('<span class="library-page-gap" aria-hidden="true">…</span>');
      const selected = page === currentPage;
      items.push(`<button class="button ${selected ? "primary" : "secondary"}" type="button"
        data-resource-page="${page}" aria-label="${t`Trang ${page}`}" aria-controls="resource-cards"${selected ? ' aria-current="page"' : ""}>${page}</button>`);
      previous = page;
    }
    resourcePages.innerHTML = items.join("");
  }

  function renderResourcePage(params = readQuery(), filters = {}) {
    const pageCount = Math.ceil(shown.length / resourcePageSize);
    const requestedPage = params.get("page");
    const pageNumber = /^\d+$/.test(requestedPage ?? "") ? Number(requestedPage) : 1;
    currentPage = Number.isSafeInteger(pageNumber) && pageNumber > 0 ? Math.min(pageNumber, Math.max(pageCount, 1)) : 1;

    const updates = {};
    for (const [name, value] of Object.entries({ ...filters, page: currentPage === 1 ? "" : String(currentPage) })) {
      if (name === "page" && waitingForUploads) continue;
      if (params.get(name) !== (value || null) || params.getAll(name).length > 1) updates[name] = value;
    }
    if (Object.keys(updates).length) writeQuery(updates, { replace: true });

    const start = (currentPage - 1) * resourcePageSize;
    const page = shown.slice(start, start + resourcePageSize);
    const count = resourceCountText(t, shown.length, start);
    resourceCount.textContent = scopeField.value === "all" ? count : `${scopeField.selectedOptions[0].text} · ${count}`;
    resourceCards.innerHTML = renderResourceCards(model, page, notes);
    resourceCards.hidden = !page.length;
    resourceEmpty.hidden = Boolean(page.length);
    renderResourcePagination(pageCount);
  }

  function renderResources(params = readQuery()) {
    const terms = searchTerms(searchable(fields.q.value).trim());
    const index = terms.length ? resourceIndex() : null;
    const track = fields.track.value;
    const kind = fields.kind.value;
    const origin = fields.origin.value;
    const sort = fields.sort.value;
    scopeField.value = params.get("scope") ?? "";
    const explicitScope = scopeField.value;
    if (!explicitScope) scopeField.value = "all";
    const scope = scopeField.value;
    const curated = scope === "featured";
    notes = guideReading.get(track);
    const sourcesInGuides = track ? notes : guided;
    const collection = curated ? curatedResources(model, track) : library;
    const inTrack = (source) => !track || track === source.track || notes?.has(source.id);
    const matchesFilters = (source) => {
      if (kind && kind !== resourceFilterIds.kind[source.kind]) return false;
      if (origin && origin !== resourceFilterIds.origin[source.origin]) return false;
      if (!index) return true;
      const entry = source.searchText ?? index.get(source.id).text;
      const note = notes?.get(source.id)?.note;
      return matches(terms, note ? `${entry} ${searchable(note)}` : entry);
    };
    const filtered = collection.filter(
      (source) =>
        (scope === "guides" ? sourcesInGuides?.has(source.id) : curated || inTrack(source)) && matchesFilters(source),
    );
    shown = sortResources(filtered, sort);
    showAll.hidden =
      Boolean(shown.length) || scope === "all" || !library.some((source) => inTrack(source) && matchesFilters(source));
    reset.hidden = !(scope !== "all" || fields.q.value || track || kind || origin || sort);
    renderResourcePage(params, { scope: explicitScope, q: fields.q.value, track, kind, origin, sort });
  }

  for (const [name, field] of Object.entries({ scope: scopeField, ...fields })) {
    field.addEventListener(name === "q" ? "input" : "change", () => {
      writeQuery({ [name]: field.value, page: "" }, { replace: name === "q" });
      renderResources();
    });
  }
  resourcePagination.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-resource-page]");
    if (button && !button.disabled) goToPage(Number(button.dataset.resourcePage));
  });
  resourceJump.addEventListener("change", () => goToPage(Number(resourceJump.value)));
  function goToPage(page) {
    if (page === currentPage) return;
    writeQuery({ page: page === 1 ? "" : page });
    renderResourcePage();
    focusResults();
  }
  function resetFilters() {
    writeQuery({ scope: "", q: "", track: "", kind: "", origin: "", sort: "", page: "" });
    read();
  }
  reset.addEventListener("click", () => {
    resetFilters();
    fields.q.focus();
  });
  showAll.addEventListener("click", () => {
    writeQuery({ scope: "all", page: "" });
    renderResources();
    focusResults();
  });

  function focusResults(target = resourceCount) {
    resourceCount.focus({ preventScroll: true });
    target.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function read() {
    const params = readFilterQuery(resourceFilterIds);
    restoreControls(fields, params);
    renderResources(params);
  }
  window.addEventListener("popstate", read);
  initResourceUploads(model, $, (uploads, published) => {
    waitingForUploads = false;
    library = [...uploads, ...resources];
    if (published) {
      resetFilters();
      focusResults($("#upload-status"));
    } else {
      read();
    }
  });
  if (location.search) read();
  else {
    shown = library;
    renderResourcePagination(Math.ceil(shown.length / resourcePageSize));
  }
}
