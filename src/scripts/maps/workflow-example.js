import { codeExerciseHref, diagramFile } from "../core/routes.js";
import { escapeHtml as esc } from "../core/model.js";

// Dùng chung cho phần minh họa trên trang và bản HTML tải về.
export function exampleText({ intro, cases }) {
  return `<p>${esc(intro)}</p>
    <dl>${cases.map(([label, result]) => `<dt>${esc(label)}</dt><dd>${esc(result)}</dd>`).join("")}</dl>`;
}

export function workflowExample({ href, sourceUrl, t, icon, english }, example) {
  const { id, title, description, height, mermaid, reference } = example;
  const file = (extension) => sourceUrl(diagramFile(id, english, extension));
  return `<figure class="workflow-example">
    <figcaption>
      <h3>${esc(title)}</h3>
      ${exampleText(example)}
      <div class="flow-actions">
        <a class="button secondary" download href="${file("html")}">${icon("download")} ${t("Tải mã HTML")}</a>
        ${mermaid ? `<a class="button secondary" download="retry.mmd" href="${file("mmd")}">${icon("download")} ${t("Tải mã Mermaid")}</a>` : ""}
      </div>
      <div class="example-links">
        <a href="${href(codeExerciseHref(id))}">Diagram Design · ${id} →</a>
        <a href="${esc(reference)}" target="_blank" rel="noopener noreferrer">${mermaid ? "mermaid_extract.py" : t("Cách vẽ sơ đồ")} ${icon("external")}</a>
      </div>
    </figcaption>
    <img src="${file("svg")}" width="360" height="${height}" alt="${esc(description)}">
  </figure>`;
}
