export function csvSelection(path, track, english) {
  if (path) return `${english ? "path" : "huong-hoc"}-${path}`;
  return track ? `${english ? "track" : "chuyen-nganh"}-${track}` : "";
}

export function downloadCsv(filename, columns, rows) {
  const row = (values) =>
    values.map((value) => `"${String(value).replaceAll('"', '""')}"`).join(",");
  const file = new Blob(["\uFEFF", [columns, ...rows].map(row).join("\r\n")], {
    type: "text/csv;charset=utf-8",
  });
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
