import { searchable } from "../search/search-utils.js";

// Neon refuses request bodies over 10 MiB, and the other form fields need 16 KiB of that.
export const maxFileSize = 10 * 1024 ** 2 - 16 * 1024;

// Anyone can post a link, so accept only ordinary web addresses. People often leave out "https://".
export function webAddress(text) {
  try {
    const address = text.trim();
    const url = new URL(/^https?:/i.test(address) ? address : "https://" + address);
    const ordinary = !url.username && !url.password && /\.[a-z][a-z\d-]*$/.test(url.hostname);
    return ordinary && url.href.length <= 1000 ? url.href : "";
  } catch {
    return "";
  }
}

function fileSize(bytes, english) {
  const megabytes = bytes >= 1024 ** 2;
  const size = megabytes ? bytes / 1024 ** 2 : Math.ceil(bytes / 1024);
  return size.toLocaleString(english ? "en" : "vi", { maximumFractionDigits: 1 }) + (megabytes ? " MB" : " KB");
}

export function initResourceUploads({ t, tracks, trackById, resources, english }, $, update) {
  const open = $("#resource-upload");
  const api = open.dataset.api;
  const origin = $('#resource-origin option[value="community"]');
  if (!api) {
    origin.remove();
    return;
  }
  origin.hidden = open.hidden = false;
  const dialog = $("#upload-dialog");
  const form = $("#upload-form");
  const file = form.elements.namedItem("file");
  const link = form.elements.namedItem("url");
  const title = form.elements.namedItem("name");
  const track = form.elements.namedItem("track");
  const filename = $("#upload-filename");
  const error = $("#upload-error");
  const status = $("#upload-status");
  const submit = $("#upload-submit");
  const cancel = $("#upload-cancel");
  const close = $("#upload-close");
  for (const { id, name } of tracks) track.add(new Option(name, id));

  function asResource({ id, name, note, track, extension, size, url, addedOn, uploadedAt }) {
    // Show where a stranger's link leads.
    const content = url
      ? [new URL(url).hostname.replace(/^www\./, "")]
      : [extension.toUpperCase(), fileSize(size, english)];
    const info = [...content, trackById.get(track)?.name].filter(Boolean).join(" · ");
    const file = api + "/" + encodeURIComponent(id);
    return {
      id: "community-" + id,
      name,
      note,
      track,
      addedOn,
      uploadedAt,
      info,
      origin: "Cộng đồng",
      kind: "Tài liệu",
      url: url || file + "?view=1",
      downloadUrl: url ? "" : file,
      searchText: searchable([name, note, info, track, t("Tài liệu"), t("Cộng đồng")].join(" ")),
    };
  }

  const offline = t("Chưa thể kết nối với thư viện chung. Trang sẽ tự thử lại.");
  let entries = [];
  let etag;
  let loading = false;
  let ready = false;
  let pendingRevision;
  async function refresh() {
    if (loading) return;
    loading = true;
    pendingRevision = undefined;
    const previous = entries;
    try {
      const result = await fetch(api, { signal: AbortSignal.timeout(10000) });
      if (!result.ok) throw new Error();
      const tag = result.headers.get("ETag");
      if (!tag || tag !== etag) {
        const list = (await result.json()).map(asResource);
        // A POST may have completed while this request was in flight.
        if (entries !== previous) return;
        entries = list;
        etag = tag;
        update(entries);
      }
      if (status.textContent === offline) status.textContent = "";
    } catch {
      if (!ready) update(entries);
      status.classList.add("is-error");
      status.textContent = offline;
    } finally {
      ready = true;
      loading = false;
      if (pendingRevision && pendingRevision !== etag) refresh();
    }
  }
  let events;
  let streaming = Boolean(window.EventSource);
  let lastEvent = 0;
  function subscribe() {
    events?.close();
    lastEvent = 0;
    if (document.hidden) return;
    refresh();
    if (!streaming) return;
    events = new EventSource(api + "/events");
    events.onmessage = ({ data }) => {
      lastEvent = Date.now();
      pendingRevision = data;
      if (data !== etag || status.textContent === offline) refresh();
    };
    events.onerror = () => {
      lastEvent = 0;
      streaming = events.readyState !== EventSource.CLOSED;
    };
  }
  // The page preloads the first list. Use it now, even in a background tab, or that tab would open with an old list.
  refresh();
  subscribe();
  document.addEventListener("visibilitychange", subscribe);
  // Some proxies buffer event streams, so poll when notifications stop. The hosted API has no stream:
  // its list reloads when the reader returns to the tab, and here only to recover from an error.
  setInterval(() => {
    if (document.hidden) return;
    if (streaming ? Date.now() - lastEvent > 25000 : status.textContent === offline) refresh();
  }, 3000);

  let suggestedName;
  function suggestName(name) {
    if (title.value.trim() && title.value !== suggestedName) return;
    title.value = suggestedName = name.trim().slice(0, title.maxLength);
  }
  open.addEventListener("click", () => {
    form.reset();
    error.textContent = "";
    filename.textContent = t("Chưa chọn tệp");
    suggestedName = "";
    track.value = $("#resource-track").value;
    dialog.showModal();
    form.scrollTop = 0;
  });
  close.addEventListener("click", () => dialog.close());
  cancel.addEventListener("click", () => dialog.close());
  dialog.addEventListener("cancel", (event) => {
    if (submit.disabled) event.preventDefault();
  });

  const tooLarge = t("Tệp vượt quá 10 MB. Hãy chọn tệp nhỏ hơn.");
  const unsupported = t("Hãy chọn tệp PDF hợp lệ hoặc tệp văn bản (.txt, .md) mã hóa UTF-8.");
  const known = t("Tài liệu này đã có trong thư viện.");
  function fileError(selected) {
    if (!selected) return t("Hãy chọn một tệp hoặc dán liên kết.");
    if (!selected.size) return t("Tệp trống. Hãy chọn tệp khác.");
    if (selected.size > maxFileSize) return tooLarge;
    if (!/\.(pdf|txt|md)$/i.test(selected.name)) return unsupported;
    return "";
  }
  function linkError() {
    const address = webAddress(link.value);
    if (!address) return t("Liên kết chưa đúng hoặc quá dài. Ví dụ: https://arxiv.org/abs/1706.03762");
    return resources.some(({ url }) => webAddress(url) === address) ? known : "";
  }
  // An entry is a file or a link, so choosing one clears the other.
  file.addEventListener("change", () => {
    const selected = file.files[0];
    link.value = "";
    error.textContent = fileError(selected);
    filename.textContent = selected ? selected.name : t("Chưa chọn tệp");
    suggestName(selected?.name.replace(/\.[^.]*$/, "").replace(/_/g, " ") ?? "");
  });
  link.addEventListener("input", () => {
    error.textContent = "";
    if (!file.value) return;
    file.value = "";
    filename.textContent = t("Chưa chọn tệp");
    suggestName("");
  });
  const failures = {
    400: t("Kiểm tra lại tên tài liệu, chuyên ngành và tệp hoặc liên kết."),
    403: t("Trang này chưa được phép đăng tài liệu."),
    409: known,
    413: tooLarge,
    415: unsupported,
    429: t("Có quá nhiều lượt tải lên. Vui lòng thử lại sau."),
    507: t("Kho lưu trữ đã đầy. Vui lòng liên hệ quản trị viên."),
  };
  function busy(active) {
    form.querySelector("fieldset").disabled = close.disabled = cancel.disabled = submit.disabled = active;
    submit.textContent = active ? t("Đang tải lên…") : t("Đăng công khai");
  }
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (submit.disabled) return;
    const source = link.value.trim() ? link : file;
    error.textContent = source === link ? linkError() : fileError(file.files[0]);
    if (error.textContent) return source.focus();
    if (!title.value.trim()) {
      error.textContent = t("Hãy nhập tên tài liệu.");
      return title.focus();
    }

    const body = new FormData(form);
    busy(true);
    try {
      const response = await fetch(api, { method: "POST", body, signal: AbortSignal.timeout(300000) });
      if (failures[response.status]) {
        error.textContent = failures[response.status];
        return;
      }
      if (!response.ok) throw new Error();
      const item = asResource(await response.json());
      entries = [item, ...entries.filter(({ id }) => id !== item.id)];
      dialog.close();
      form.reset();
      status.classList.remove("is-error");
      status.textContent = t("Đã đăng tài liệu. Mọi người đều có thể xem.");
      update(entries, true);
      setTimeout(() => {
        if (!status.classList.contains("is-error")) status.textContent = "";
      }, 8000);
    } catch {
      error.textContent = t("Chưa xác nhận được kết quả tải lên. Hãy kiểm tra thư viện trước khi thử lại.");
    } finally {
      busy(false);
      if (error.textContent) error.scrollIntoView({ block: "nearest" });
    }
  });
}
