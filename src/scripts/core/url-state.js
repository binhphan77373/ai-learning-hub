export function readQuery() {
  return new URL(location.href).searchParams;
}

// Chỉ chuyển những mốc cũ đã có đường dẫn hoặc tham số tương ứng.
export function restoreBookmark() {
  if (!location.hash) return;
  let id;
  try {
    id = decodeURIComponent(location.hash.slice(1));
  } catch {
    return;
  }
  const target = document.getElementById(id);
  if (!target) return;
  const url = new URL(location.href);
  if (target.matches(".knowledge-topic")) url.searchParams.set("topic", target.dataset.topic);
  else if (target.matches(".code-catalog")) url.searchParams.set("catalog", id.slice("catalog-".length));
  else if (id === "replay-gate") url.searchParams.set("section", id);
  else if (id !== document.body.dataset.section) return;
  url.hash = "";
  history.replaceState(history.state, "", url);
}

// Chèn cạnh ô tìm kiếm của bảng để giữ thao tác ngay cả khi app.js tải chậm hoặc bị ngắt.
export function prepareModuleSearch(write) {
  const field = document.getElementById("module-search");
  field.value = new URLSearchParams(location.search).get("q")?.replace(/[\r\n]+/g, " ") ?? "";
  const save = () => write({ q: field.value }, { replace: true });
  field.addEventListener("input", save);
  document.addEventListener("DOMContentLoaded", () => field.removeEventListener("input", save), { once: true });
}

export function readFilterQuery(aliases = {}) {
  const params = readQuery();
  const updates = {};
  for (const [name, values] of Object.entries(aliases)) {
    const value = params.get(name);
    if (!Object.hasOwn(values, value) || values[value] === value) continue;
    const id = values[value];
    params.set(name, id);
    updates[name] = id;
  }
  const query = params.get("q");
  const singleLine = query?.replace(/[\r\n]+/g, " ");
  if (query !== null && singleLine !== query) {
    params.set("q", singleLine);
    updates.q = singleLine;
  }
  if (Object.keys(updates).length) writeQuery(updates, { replace: true });
  return params;
}

export function writeQuery(values, { replace = false } = {}) {
  const url = new URL(location.href);
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
    else url.searchParams.delete(key);
  }
  if (url.href !== location.href) {
    if (replace) history.replaceState(history.state, "", url);
    else history.pushState(history.state, "", url);
    window.dispatchEvent(new Event("roadmap-query-change"));
  }
}

export function restoreControls(fields, params = readQuery()) {
  for (const [name, control] of Object.entries(fields)) {
    const value = params.get(name);
    if (control instanceof HTMLSelectElement) {
      control.value = Array.from(control.options).some((option) => option.value === value) ? value : "";
      if (control.selectedIndex === -1) control.selectedIndex = 0;
    } else if (control.value !== (value ?? "")) {
      control.value = value ?? "";
    }
  }
}
