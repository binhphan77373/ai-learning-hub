import assert from "node:assert/strict";
import test from "node:test";
import { readScriptGraph, sourceHtml } from "../scripts/site/assets.mjs";
import { languages } from "../scripts/site/catalog.mjs";
import { prepareTemplate, renderPage } from "../scripts/site/template.mjs";

const scriptGraph = readScriptGraph();
const prepare = (source, language) =>
  prepareTemplate(source, language, "assets/runtime/test/", "assets/styles/site.css");
const render = (template, language, path) =>
  renderPage(template, path, language.pages.get(path), language, {
    scriptGraph,
    siteUrl: "https://roadmap.invalid/test/",
  });

test("Thay đổi khoảng trắng, dấu nháy và thứ tự thuộc tính không làm lẫn trang hoặc sai liên kết", () => {
  const source = `<!doctype html><html lang="{{ lang }}"><head><!--slot:metadata  --></head><body>
    <a data-view='maps'
       href = 'so-do/'><span class='example' data-icon='network'> </span></a>
    <main>
      <section id='map' data-page = 'maps'  >
        <a data-map-mode='tien-quyet' href='so-do/tien-quyet/'>A</a>
        <!--   slot: map-content   -->
      </section>
      <section data-page='planner' id="planner">B</section>
    </main>
    <picture><source data-srcset='assets/images/cu-la-ban.avif'><img data-src='assets/images/cu-la-ban.webp'></picture>
    <img srcset='assets/images/brand-72.webp 2x,assets/images/brand-108.webp 3x'>
  </body></html>`;
  for (const language of languages) {
    const template = prepare(source, language);
    const maps = language.english ? "diagrams" : "so-do";
    const mode = language.english ? "prerequisites" : "tien-quyet";
    const html = render(template, language, `${maps}/${mode}/ML01`);
    assert.ok(html.includes(`href="${maps}/" aria-current="page"`));
    assert.ok(html.includes(`href="${maps}/${mode}/" aria-current="page"`));
    const up = language.english ? "../" : "";
    assert.ok(html.includes(`data-src="${up}assets/images/cu-la-ban.webp"`));
    assert.ok(html.includes(`data-srcset="${up}assets/images/cu-la-ban.avif"`));
    assert.ok(html.includes(`srcset="${up}assets/images/brand-72.webp 2x, ${up}assets/images/brand-108.webp 3x"`));
    assert.match(html, /<svg .*?<path/s);
    assert.match(html, /data-module="ML01"/);
    assert.doesNotMatch(html, /id="planner"|data-page=|\{\{|<!--\s*slot:/);
    const planner = render(template, language, language.english ? "study-plan" : "ke-hoach");
    assert.match(planner, /id="planner"/);
    assert.doesNotMatch(planner, /id="map"|aria-current="page"/);
  }
});

test("Dùng lại mẫu theo từng tab mà vẫn thay đúng nội dung từng học phần", () => {
  const language = languages[0];
  const template = prepare(sourceHtml(), language);
  for (const id of ["ML01", "ML02", "ML01"]) {
    const html = render(template, language, "so-do/tien-quyet/" + id);
    assert.ok(html.includes(`id="map-chain" data-goal="${id}"`));
    assert.match(html, /data-map-mode="tien-quyet" aria-current="page"/);
    const overview = render(template, language, "so-do");
    assert.match(overview, /data-map-mode="tong-quan" aria-current="page"/);
    assert.doesNotMatch(overview, /id="map-chain"/);
  }
});

test("Dừng build khi thiếu trang, khai báo trùng hoặc dùng tên slot không có dữ liệu", () => {
  const check = (body) =>
    render(prepare(`<!doctype html><body>${body}</body>`, languages[0]), languages[0], "ke-hoach");
  const planner = '<section data-page="planner"></section>';
  assert.throws(() => check(""), /data-page="planner".*0/);
  assert.throws(() => check(planner + planner), /data-page="planner".*2/);
  assert.throws(() => check(planner + "<!-- slot:missing -->"), /ke-hoach.*missing/);
});
