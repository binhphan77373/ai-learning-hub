export function spreadsheetSelection(path, track, english) {
  if (path) return `${english ? "path" : "huong-hoc"}-${path}`;
  return track ? `${english ? "track" : "chuyen-nganh"}-${track}` : "";
}

export function planSelection(goal, scope, english) {
  if (goal === "core") return "core";
  const track = goal.startsWith("track:") ? goal.slice(6) : "";
  const selection = spreadsheetSelection(track ? "" : goal, track, english);
  const suffix = english ? scope : { full: "day-du", lean: "rut-gon" }[scope];
  return `${selection}-${suffix}`;
}

export function resourceUrls(ids, { sourceById, sourceUrl }, siteRoot) {
  return [...new Set(ids.map((id) => new URL(sourceUrl(sourceById.get(id).url), siteRoot).href))];
}

export function withResourceColumns(columns, rows, t) {
  const count = rows.reduce((max, { links }) => Math.max(max, links.length), 0);
  const resourceColumns = Array.from({ length: count }, (_, index) => t`Tài liệu ${index + 1}`);
  return {
    columns: [...columns, ...resourceColumns],
    rows: rows.map(({ values, links }) => [...values, ...links, ...Array(count - links.length).fill("")]),
  };
}

function createCsv(columns, rows) {
  const row = (values) =>
    values.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",");
  return new Blob(["\uFEFF", [columns, ...rows].map(row).join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
}

function download(filename, file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export function bindSpreadsheetDownloads(container, status, getData) {
  const pending = new Set();
  container.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-export-format]");
    if (!button || button.disabled) return;
    const format = button.dataset.exportFormat;
    if (pending.has(format)) return;
    pending.add(format);
    button.setAttribute("aria-busy", "true");
    status.textContent = "";
    try {
      const { filename, sheet, columns, rows } = getData();
      if (format === "xlsx") {
        const { createXlsx } = await import("./xlsx.js");
        download(`${filename}.xlsx`, createXlsx(sheet, columns, rows));
      } else {
        download(`${filename}.csv`, createCsv(columns, rows));
      }
    } catch (error) {
      status.textContent = status.dataset.error;
      console.error(error);
    } finally {
      button.removeAttribute("aria-busy");
      pending.delete(format);
    }
  });
}
