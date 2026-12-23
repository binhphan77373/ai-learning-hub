import { escapeHtml as esc } from "../../src/scripts/core/model.js";
import { diagramFile } from "../../src/scripts/core/routes.js";
import { exampleText } from "../../src/scripts/maps/workflow-example.js";

// Chỉ dựng hình trên máy chủ. Trang quy trình và bản tải về dùng cùng một SVG.
function ragDiagram(labels) {
  return `<g fill="none" stroke="#435675" stroke-width="1.5">
    <path d="M180 44 V68 M80 116 H64 Q56 116 56 124 V192 M280 116 H296 Q304 116 304 124 V192"/>
  </g>
  <path d="M176 60 h8 l-4 8 Z M52 184 h8 l-4 8 Z M300 184 h8 l-4 8 Z" fill="#435675"/>
  <g fill="white" stroke="#536584">
    <rect x="80" y="4" width="200" height="40" rx="6"/>
    <rect x="4" y="192" width="168" height="40" rx="20"/>
    <rect x="188" y="192" width="168" height="40" rx="20"/>
  </g>
  <polygon points="180,68 280,116 180,164 80,116" fill="#e8f1ff" stroke="#0b57d0" stroke-width="1.5"/>
  <text x="180" y="29">${labels.retrieve}</text>
  <text x="180" y="121" fill="#0842a0" font-weight="bold">${labels.enough}</text>
  <g fill="#435675" font-size="15" font-style="italic">
    <text x="80" y="157">${labels.yes}</text>
    <text x="272" y="157">${labels.no}</text>
  </g>
  <text x="88" y="217">${labels.answer}</text>
  <text x="272" y="217">${labels.abstain}</text>`;
}

function mcpDiagram(labels) {
  const response = (y, id, result) => `<text x="112" y="${y}" fill="#0842a0" font-weight="bold">[${id}]</text>
  <path d="M304 ${y + 28} H180 M180 ${y + 64} H56" stroke="#435675" stroke-width="1.5" stroke-dasharray="5 4"/>
  <path d="M180 ${y + 28} l8 -4 v8 Z M56 ${y + 64} l8 -4 v8 Z" fill="#435675"/>
  <text x="242" y="${y + 20}">${result}</text>
  <text x="118" y="${y + 56}">${result}</text>`;
  return `<path d="M56 40 V328 M180 40 V328 M304 40 V328" stroke="#536584" stroke-dasharray="4 4"/>
  <path d="M56 76 H180 M180 112 H304" stroke="#0b57d0" stroke-width="1.5"/>
  <path d="M180 76 l-8 -4 v8 Z M304 112 l-8 -4 v8 Z" fill="#0b57d0"/>
  <g fill="white" stroke="#536584">
    <rect x="4" y="4" width="104" height="36" rx="6"/>
    <rect x="128" y="4" width="104" height="36" rx="6"/>
    <rect x="252" y="4" width="104" height="36" rx="6"/>
  </g>
  <text x="56" y="27">${labels.app}</text>
  <text x="180" y="27">MCP client</text>
  <text x="304" y="27">MCP server</text>
  <text x="118" y="68">${labels.book}</text>
  <text x="242" y="104" font-family="monospace" font-size="14">tools/call</text>
  <rect x="12" y="132" width="336" height="196" rx="4" fill="none" stroke="#536584"/>
  <rect x="12" y="132" width="40" height="24" rx="2" fill="#e8f1ff" stroke="#536584"/>
  <text x="32" y="149" font-size="13">ALT</text>
  <path d="M12 232 H348" stroke="#536584" stroke-dasharray="4 4"/>
  ${response(152, "B01", "Python 101")}
  ${response(248, "B99", labels.missing)}`;
}

function retryDiagram(labels) {
  return `<path d="M136 44 V68 M136 148 V196 M136 276 V312 M216 108 H288 V148 M52 236 H12 V24 H52"
    fill="none" stroke="#435675" stroke-width="1.5" stroke-linejoin="round"/>
  <path d="M136 68 l-4 -8 h8 Z M136 196 l-4 -8 h8 Z M136 312 l-4 -8 h8 Z M288 148 l-4 -8 h8 Z M52 24 l-8 -4 v8 Z" fill="#435675"/>
  <g fill="white" stroke="#536584">
    <rect x="52" y="4" width="168" height="40" rx="6"/>
    <rect x="220" y="148" width="136" height="40" rx="20"/>
    <rect x="48" y="312" width="176" height="40" rx="20"/>
    <polygon points="136,68 216,108 136,148 56,108"/>
  </g>
  <polygon points="136,196 220,236 136,276 52,236" fill="#e8f1ff" stroke="#0b57d0" stroke-width="1.5"/>
  <text x="136" y="29">${labels.call}</text>
  <text x="136" y="113">${labels.timeout}</text>
  <text x="288" y="173">${labels.done}</text>
  <text x="136" y="241" fill="#0842a0" font-weight="bold">${labels.retried}</text>
  <text x="136" y="337">${labels.stop}</text>
  <g fill="#435675" font-size="15" font-style="italic">
    <text x="260" y="99">${labels.no}</text>
    <text x="160" y="177">${labels.yes}</text>
    <text x="160" y="298">${labels.yes}</text>
    <text x="68" y="177">${labels.retry}</text>
  </g>`;
}

function retryMermaid(labels) {
  return `flowchart TD
  call["${labels.call}"] --> timeout{"${labels.timeout}"}
  timeout -->|${labels.no}| done(["${labels.done}"])
  timeout -->|${labels.yes}| retried{"${labels.retried}"}
  retried -->|${labels.retry}| call
  retried -->|${labels.yes}| stop(["${labels.stop}"])
`;
}

const drawings = {
  DD001: { height: 240, draw: ragDiagram },
  DD002: { height: 336, draw: mcpDiagram },
  DD003: { height: 360, draw: retryDiagram, mermaid: retryMermaid },
};

function standalone(id, english, example, svg) {
  return `<!doctype html>
<html lang="${english ? "en" : "vi"}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(example.title)}</title>
  <style>
    body { max-width: 36rem; margin: 2rem auto; padding: 0 1rem; color: #142748; font: 18px/1.4 "Times New Roman", serif }
    h1 { font-size: 1.6em }
    svg { display: block; width: 100%; max-width: 28rem; margin: auto }
    dt { margin-top: 0.6em; font-weight: bold }
    dd { margin: 0 }
  </style>
</head>
<body>
  <small>AI Learning Hub · Diagram Design · ${id}</small>
  <h1>${esc(example.title)}</h1>
  ${svg}
  ${exampleText(example)}
</body>
</html>`;
}

export function prepareDiagrams({ codeCatalogs, mapData }, english, files) {
  const examples = new Map();
  for (const { id, example, flow, links } of codeCatalogs.flatMap((catalog) => catalog.items)) {
    if (!example) continue;
    const { height, draw, mermaid } = drawings[id];
    const { labels, ...caption } = example;
    const slug = `${id.toLowerCase()}-${english ? "en" : "vi"}`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 360 ${height}" role="img"
  aria-labelledby="${slug}-title ${slug}-desc" text-anchor="middle" fill="#142748" font-size="16"
  font-family="Times New Roman, Times, Liberation Serif, serif">
  <title id="${slug}-title">${esc(example.title)}</title>
  <desc id="${slug}-desc">${esc(example.description)}</desc>
  ${draw(Object.fromEntries(Object.entries(labels).map(([key, value]) => [key, esc(value)])))}
</svg>`;
    files.set(diagramFile(id, english, "svg"), svg);
    files.set(diagramFile(id, english), standalone(id, english, example, svg));
    if (mermaid) files.set(diagramFile(id, english, "mmd"), mermaid(labels));
    examples.set(flow, { ...caption, id, height, mermaid: Boolean(mermaid), reference: links[0].url });
  }
  return { ...mapData, flows: mapData.flows.map((flow) => ({ ...flow, example: examples.get(flow.id) })) };
}
