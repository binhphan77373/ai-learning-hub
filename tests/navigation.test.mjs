import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";
import { chromium } from "playwright-core";
import { buildTarget } from "../scripts/site/config.mjs";

const { output } = buildTarget();
const root = "https://roadmap.invalid/preview/";
let browser;
before(async () => {
  browser = await chromium.launch(
    process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: "chrome" },
  );
});
after(async () => browser?.close());

async function openPage(t, width, javaScriptEnabled = true) {
  const page = await browser.newPage({
    viewport: { width, height: 812 },
    isMobile: width < 600,
    hasTouch: width < 600,
    reducedMotion: "reduce",
    javaScriptEnabled,
  });
  page.setDefaultTimeout(6000);
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(response.url());
  });
  // Chạy trên bản build dưới một thư mục con, không kết nối website hay API thật.
  await page.route("**/*", async (route) => {
    const url = new URL(route.request().url());
    if (!url.href.startsWith(root)) return route.abort();
    const relative = url.pathname.slice(new URL(root).pathname.length);
    const file = new URL(relative + (relative.endsWith("/") || !relative ? "index.html" : ""), output);
    if (!file.href.startsWith(output.href)) return route.abort();
    await route.fulfill({ path: fileURLToPath(file) });
  });
  t.after(async () => {
    await page.close();
    assert.deepEqual(errors, []);
  });
  return page;
}

async function checkWidth(page) {
  assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), page.url());
}

const ids = (page, parent) =>
  page.locator(parent + " [data-module]").evaluateAll((links) => links.map((link) => link.dataset.module));

test("Vệt sáng đi theo con trỏ, rời thẻ cũ và tắt khi giảm chuyển động", async (t) => {
  const page = await openPage(t, 1366);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root);
  const card = page.locator(".guide-card").first();
  const button = page.locator(".hero-actions .primary");
  const light = (element) => element.evaluate((el) => el.style.getPropertyValue("--glass-at"));
  const box = await card.boundingBox();
  // Di chuột trong cùng một thẻ, tránh để hover() tự cuộn trong lúc thẻ dịch lên.
  for (const x of [40, 170]) {
    await page.mouse.move(box.x + x, box.y + 40);
    await page.waitForFunction((x) => {
      const el = document.querySelector(".guide-card");
      return getComputedStyle(el).backgroundImage.includes(`at ${x - el.clientLeft}px `);
    }, x);
  }
  await button.hover();
  await page.waitForFunction(() =>
    document.querySelector(".hero-actions .primary").style.getPropertyValue("--glass-at"),
  );
  assert.equal(await light(card), "");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.waitForFunction(
    () => !document.querySelector(".hero-actions .primary").style.getPropertyValue("--glass-at"),
  );
  await card.hover();
  await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
  assert.equal(await light(card), "");
  assert.equal(await card.evaluate((el) => getComputedStyle(el).transform), "none");
  await page.emulateMedia({ forcedColors: "active" });
  assert.equal(await page.locator(".topbar").evaluate((el) => getComputedStyle(el).backdropFilter), "none");
  await checkWidth(page);
});

test("Vệt phản sáng chuyển giữa các liên kết trong Tài nguyên chuyên ngành", async (t) => {
  const page = await openPage(t, 1366);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto(root + "chuyen-nganh/ml/");
  const links = page.locator(".guide-resources a");
  for (const index of [0, 1]) {
    await links.nth(index).locator("span").last().hover();
    await page.waitForFunction((i) => {
      const link = document.querySelectorAll(".guide-resources a")[i];
      const light = link.style.getPropertyValue("--glass-at");
      return light && getComputedStyle(link).backgroundImage.includes("at " + light);
    }, index);
  }
  assert.equal(await links.first().evaluate((el) => el.style.getPropertyValue("--glass-at")), "");
  await page.emulateMedia({ forcedColors: "active" });
  await page.waitForFunction(
    () => getComputedStyle(document.querySelector(".guide-resources")).backdropFilter === "none",
  );
});

for (const width of [1366, 375]) {
  test(`Các khung bên và liên kết dùng nền kính ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    for (const [path, selectors] of [
      ["chuyen-nganh/ml/", [".guide-resources", ".guide-resources a", ".guide-aside section", ".related-links a"]],
      ["bat-dau/nhap-mon/", [".guide-aside nav", ".foundation-links a"]],
      ["xu-the/harness/", [".trend-toc", ".trend-toc a", ".trend-modules .detail-links a"]],
      ["bang-hoc/", [".sidebar", ".track-filter", ".sheet th"]],
      ["so-do/", [".branch-column", ".branch-link"]],
      ["ke-hoach/?goal=mleng", [".plan-summary", ".plan-phase details", ".plan-item"]],
    ]) {
      await page.goto(root + path);
      for (const selector of selectors) {
        const elements = page.locator(selector);
        await elements.first().waitFor({ state: "attached" });
        assert.ok(
          await elements.evaluateAll((els) =>
            els.every((el) => getComputedStyle(el).backgroundImage.includes("linear-gradient")),
          ),
          path + " " + selector,
        );
      }
      await checkWidth(page);
    }
    await page.locator(".footer").scrollIntoViewIfNeeded();
    const pet = await page.locator(".footer-bottom .roadmap-pet").boundingBox();
    const top = page.locator("#footer-to-top");
    assert.ok(pet.x + pet.width <= (await top.boundingBox()).x);
    await top.click();
    assert.equal(await page.evaluate(() => scrollY), 0);
  });

  test(`Lưới nền tự cuộn và trở về ảnh tĩnh khi giảm chuyển động ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await page.goto(root);
    const layer = page.locator(".wave-mesh");
    const canvas = layer.locator("canvas");
    await canvas.waitFor();
    assert.equal(await layer.evaluate((el) => getComputedStyle(el).pointerEvents), "none");
    // Lưới được vẽ trong Worker và không tải ảnh tĩnh thay thế.
    assert.ok(await page.evaluate(() => document.documentElement.classList.contains("mesh-live")));
    assert.equal(await layer.evaluate((el) => getComputedStyle(el).backgroundImage), "none");
    assert.ok(
      !(await page.evaluate(() =>
        performance.getEntriesByType("resource").some(({ name }) => name.includes("wave-mesh.svg")),
      )),
    );
    // So sánh ảnh chụp một lát cắt của lưới khi không có thao tác chuột hay cuộn trang.
    const box = await canvas.boundingBox();
    const clip = { x: box.x + Math.floor(box.width * 0.8), y: box.y, width: 2, height: Math.min(box.height, 600) };
    const first = await page.screenshot({ clip });
    let moved = false;
    for (let attempt = 0; attempt < 30 && !moved; attempt++) {
      await page.waitForTimeout(100);
      moved = !first.equals(await page.screenshot({ clip }));
    }
    assert.ok(moved, "Lưới nền không chuyển động.");
    assert.equal(await page.evaluate(() => scrollY), 0);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await canvas.waitFor({ state: "detached" });
    assert.match(await layer.evaluate((el) => getComputedStyle(el).backgroundImage), /wave-mesh\.svg/);
    await page.emulateMedia({ reducedMotion: "no-preference" });
    await canvas.waitFor();
    assert.equal(await canvas.count(), 1);
    await checkWidth(page);
  });

  test(`Bộ lọc có mặt kính và chọn được bằng chạm hoặc bàn phím ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    await page.goto(root + "tai-lieu/");
    const scope = page.locator("#resource-scope");
    const fields = page.locator(".resource-filters :is(.search-field, .select-field)");
    await scope.waitFor();
    assert.ok(
      await fields.evaluateAll((els) => els.every((el) => getComputedStyle(el).backgroundImage.includes("gradient"))),
    );
    await scope.click();
    assert.match(await scope.evaluate((el) => getComputedStyle(el, "::picker(select)").backdropFilter), /blur/);
    const featured = scope.locator('[value="featured"]');
    const box = await featured.boundingBox();
    assert.ok(box.x >= 0 && box.x + box.width <= width);
    if (width < 600) {
      await page.touchscreen.tap(box.x + box.width / 2, box.y + box.height / 2);
    } else {
      await page.keyboard.press("ArrowDown");
      await page.keyboard.press("Enter");
    }
    await page.waitForURL(root + "tai-lieu/?scope=featured");
    assert.match(await page.innerText("#resource-count"), /Nên đọc trước/);
    await scope.click();
    assert.match(await featured.evaluate((el) => getComputedStyle(el).backgroundImage), /gradient/);
    await page.keyboard.press("Escape");
    assert.equal(await scope.inputValue(), "featured");
    await checkWidth(page);
  });

  test(`Mũi tên chuyển bài nằm ngoài tiêu đề và giữ đúng lộ trình ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    const course = root + "ai-engineering/";
    const prev = page.locator('.study-pager [rel="prev"]');
    const next = page.locator('.study-pager [rel="next"]');
    await page.goto(course + "?lesson=AE1904");
    assert.match(await prev.innerText(), /AE1903/);
    assert.match(await next.innerText(), /AE1905/);
    for (const link of [prev, next]) {
      const icon = await link.locator("svg").boundingBox();
      const copy = await link.locator(".study-pager-copy").boundingBox();
      assert.ok(link === prev ? icon.x + icon.width < copy.x : copy.x + copy.width < icon.x);
      assert.ok(Math.abs(icon.y + icon.height / 2 - copy.y - copy.height / 2) < 1);
    }
    await checkWidth(page);
    await next.locator("svg").click();
    await page.waitForURL(course + "?lesson=AE1905");
    await prev.locator("svg").click();
    await page.waitForURL(course + "?lesson=AE1904");
    await page.goto(course + "?lesson=AE1322&track=agent-skills");
    await next.waitFor();
    assert.equal(await prev.count(), 0);
    await next.click();
    await page.waitForURL(course + "?lesson=AE1324&track=agent-skills");
  });

  test(`Hướng học và sơ đồ giữ cùng phạm vi, học phần và thứ tự ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    const card = page.locator('#path-cards article:has([data-select-plan][href*="goal=mleng"])');
    const map = page.locator(".role-summary");
    const checkLinks = async (container, scope) => {
      for (const [selector, view] of [
        ["[data-select-plan]", "ke-hoach"],
        ["[data-plan-table]", "bang-hoc"],
      ]) {
        assert.equal(
          await container.locator(selector).evaluate((link) => link.href),
          root + view + "/?goal=mleng&scope=" + scope,
        );
      }
      await checkWidth(page);
    };
    await page.goto(root + "huong-hoc/");
    await page.waitForSelector("#path-scope:enabled");
    await checkLinks(card, "full");
    assert.match(await card.innerText({ timeout: 3000 }), /31 học phần/);
    const milestones = await card.locator(".path-goals a").evaluateAll((links) => links.map((a) => a.dataset.module));
    assert.equal(
      await page.evaluate(() =>
        performance.getEntriesByType("resource").some(({ name }) => /\/assets\/content\//.test(name)),
      ),
      false,
    );
    await page.selectOption("#path-scope", "lean");
    await checkLinks(card, "lean");
    assert.match(await card.innerText(), /20 học phần/);
    await page.goBack();
    await checkLinks(card, "full");
    await page.goForward();
    await checkLinks(card, "lean");
    await card.locator("[data-select-plan]").click();
    await page.waitForSelector("#plan-table-link");
    const lean = await ids(page, "#plan-phases");
    assert.equal(lean.length, 20);
    assert.deepEqual(
      lean.filter((id) => milestones.includes(id)),
      milestones,
    );
    await page.goto(root + "bang-hoc/?path=mleng");
    await page.waitForSelector("#module-rows tr");
    assert.deepEqual(await ids(page, "#module-rows"), lean);
    await page.goto(root + "so-do/tong-quan/mleng/");
    await page.waitForSelector("#map-content.is-ready");
    await checkLinks(map, "lean");
    assert.match(await map.locator(".route-counts strong").innerText(), /^20 /);
    assert.deepEqual(await page.locator(".role-milestones .lesson-id").allTextContents(), milestones);
    await page.selectOption("#path-scope", "full");
    await page.reload();
    await page.waitForSelector("#map-content.is-ready");
    await checkLinks(map, "full");
    assert.match(await map.locator(".route-counts strong").innerText(), /^31 /);
    await map.locator("[data-plan-table]").click();
    await page.waitForSelector("#module-rows tr");
    const full = await ids(page, "#module-rows");
    assert.equal(full.length, 31);
    assert.deepEqual(
      full.filter((id) => lean.includes(id)),
      lean,
    );
  });

  test(`Link cũ và các nút chuyển chủ đề Deep Learning bỏ dấu # ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    const base = root + "chuyen-nganh/dl/";
    const topic = "hieu-nang-huan-luyen";
    const url = base + "?source=share&topic=" + topic;
    await page.goto(base + "?source=share#dl-" + topic);
    await page.waitForSelector(".knowledge.is-ready #dl-" + topic + ".is-open");
    assert.equal(page.url(), url);
    assert.equal(
      await page.locator("#language-switch").evaluate((link) => link.href),
      root + "en/specializations/dl/?source=share&topic=training-performance",
    );
    const article = base + "kien-thuc/" + topic + "/";
    const link = page.locator('[data-knowledge-target="dl-' + topic + '"]');
    assert.equal(await link.evaluate((a) => a.href), article);
    await page.click('.is-open [data-knowledge-step="1"]');
    await page.waitForURL(base + "?source=share&topic=nen-mo-hinh");
    await page.click('.is-open [data-knowledge-step="-1"]');
    await page.waitForURL(url);
    await page.click(".is-open .knowledge-link");
    await page.waitForURL(article);
    assert.equal(await page.innerText("h1"), "Hiệu năng huấn luyện");
    await page.click(".guide-breadcrumb a:last-child");
    await page.waitForURL(base + "kien-thuc/");
    await page.waitForSelector(".knowledge.is-ready");
    assert.equal(await page.evaluate(() => document.activeElement.id), "dl-kien-thuc");
  });

  test(`Lọc chủ đề, tải lại và mở liên kết đã chia sẻ ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    const base = root + "chuyen-nganh/base/";
    const input = ".knowledge.is-ready [data-knowledge-search]";
    const target = "base-tinh-toan-khoa-hoc";
    await page.goto(base + "#base-cong-cu-lap-trinh");
    await page.waitForURL(base + "?topic=cong-cu-lap-trinh");
    await page.fill(input, "NumPy");
    await page.waitForURL(base + "?topic=tinh-toan-khoa-hoc");
    await page.reload();
    await page.waitForSelector(".knowledge.is-ready #" + target + ".is-open");
    assert.equal(await page.inputValue(input), "NumPy");
    await checkWidth(page);
    const shared = page.url();
    await page.fill(input, "zzz-khong-co-chu-de-12345");
    await page.waitForURL(base);
    assert.equal(await page.locator(".knowledge-topic.is-open").count(), 0);
    await page.fill(input, "numpy");
    await page.waitForURL(shared);
    await page.goto(root);
    await page.goto(shared);
    await page.waitForSelector(".knowledge.is-ready #" + target + ".is-open");
    assert.equal(await page.inputValue(input), "");
  });

  test(`Bảng giữ đúng học phần và thứ tự của kế hoạch ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    for (const [goal, scope] of [
      ["mleng", "full"],
      ["mleng", "lean"],
      ["track:ml", "full"],
      ["track:ml", "lean"],
    ]) {
      const query = new URLSearchParams({ goal, scope });
      await page.goto(root + "ke-hoach/?" + query);
      await page.waitForSelector("#plan-table-link");
      const plan = await ids(page, "#plan-phases");
      assert.ok(plan.includes("ML01"));
      assert.equal(Number.parseInt(await page.innerText(".plan-stats strong:first-child"), 10), plan.length);
      await page.click("#plan-table-link");
      await page.waitForSelector("#module-rows tr");
      assert.deepEqual(await ids(page, "#module-rows"), plan);
      await checkWidth(page);
      await page.click("#language-switch");
      await page.waitForSelector("#module-rows tr");
      assert.equal(page.url(), root + "en/modules/?" + query);
      assert.deepEqual(await ids(page, "#module-rows"), plan);
    }
    const [download] = await Promise.all([page.waitForEvent("download"), page.click("#export-csv")]);
    const csv = await readFile(await download.path(), "utf8");
    assert.deepEqual(
      csv
        .split("\r\n")
        .slice(1)
        .map((row) => row.split('"')[1]),
      await ids(page, "#module-rows"),
    );
    assert.ok(csv.includes("https://"));
    const planned = await ids(page, "#module-rows");
    const trackCount = Number(await page.innerText('[data-track="ml"] .track-count'));
    const total = Number(await page.innerText('[data-track=""] .track-count'));
    await page.click('[data-track="ml"]');
    assert.equal(page.url(), root + "en/modules/?track=ml");
    assert.equal((await ids(page, "#module-rows")).length, trackCount);
    await page.goBack();
    assert.deepEqual(await ids(page, "#module-rows"), planned);
    await page.click("#clear-filters");
    assert.equal(page.url(), root + "en/modules/");
    assert.equal((await ids(page, "#module-rows")).length, total);
  });

  test(`Chuyển ngôn ngữ hai chiều tại đúng chủ đề ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    await page.goto(root + "chuyen-nganh/base/");
    await page.waitForSelector(".knowledge.is-ready");
    const vi = "base-cong-cu-lap-trinh";
    await page.click(width < 640 ? "#" + vi + " .knowledge-trigger" : `[data-knowledge-target="${vi}"]`);
    for (const [id, lang, name, path] of [
      ["base-development-tools", "en", "English", "en/specializations/base/?topic=development-tools"],
      [vi, "vi", "Tiếng Việt", "chuyen-nganh/base/?topic=cong-cu-lap-trinh"],
    ]) {
      const link = page.getByRole("link", { name, exact: true });
      assert.equal(await page.locator(".topbar-actions img").count(), 1);
      const flag = await link.locator("img").evaluate(async (img) => {
        await img.decode();
        return [img.src, img.currentSrc, img.width, img.height];
      });
      const asset = root + "assets/images/flag-" + lang;
      assert.deepEqual(flag, [asset + ".png", asset + ".svg", 27, 18]);
      await link.click();
      await page.waitForSelector(`.is-ready #${id}.is-open`);
      assert.equal(await page.locator("html").getAttribute("lang"), lang);
      assert.equal(await page.locator("#language-switch").getAttribute("hreflang"), lang === "vi" ? "en" : "vi");
      assert.equal(page.url(), root + path);
      await checkWidth(page);
    }
  });

  test(`Chuỗi tiên quyết, lịch sử và metadata ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    await page.goto(root + "so-do/tien-quyet/ML01/");
    await page.waitForSelector("#map-content.is-ready");
    await page.click("[data-open-chain]");
    await page.waitForSelector("#map-chain[open] .graph-goal");
    assert.equal(page.url(), root + "so-do/tien-quyet/ML01/chuoi/");
    await page.click("#language-switch");
    await page.waitForSelector("#map-content.is-ready #map-chain[open]");
    assert.equal(page.url(), root + "en/diagrams/prerequisites/ML01/chain/");
    await checkWidth(page);
    await page.click("#map-chain summary");
    await page.waitForURL(root + "en/diagrams/prerequisites/ML01/");
    await page.reload();
    await page.waitForSelector("#map-content.is-ready #map-chain:not([open])");
    await page.selectOption("#map-module", "ML02");
    assert.match(await page.title(), /ML02/);
    assert.match(await page.getAttribute('link[rel="canonical"]', "href"), /\/en\/diagrams\/prerequisites\/ML02\/$/);
    assert.match(await page.getAttribute('link[hreflang="vi"]', "href"), /\/so-do\/tien-quyet\/ML02\/$/);
    await page.click('[data-map-mode="quy-trinh"]');
    await page.selectOption("#map-flow", "rag");
    assert.match(await page.getAttribute('meta[property="og:url"]', "content"), /\/workflows\/rag\/$/);
    assert.equal(await page.locator(".workflow-example h3").textContent(), "When should a RAG system answer?");
    await page.goBack();
    assert.equal(await page.locator(".workflow-example").count(), 0);
    await page.goBack();
    await page.waitForSelector('#map-chain[data-goal="ML02"]');
    await page.click("#map-chain summary");
    await page.waitForURL(root + "en/diagrams/prerequisites/ML02/chain/");
    await page.click("#language-switch");
    await page.waitForSelector('#map-content.is-ready #map-chain[open][data-goal="ML02"]');
  });
}

test("Bookmark cũ trong cùng trang và đường dẫn đánh số mở đúng chủ đề", async (t) => {
  const page = await openPage(t, 1366);
  const base = root + "chuyen-nganh/dl/";
  await page.goto(base);
  await page.waitForSelector(".knowledge.is-ready");
  await page.evaluate(() => {
    location.hash = "dl-hieu-nang-huan-luyen";
  });
  await page.waitForURL(base + "?topic=hieu-nang-huan-luyen");
  await page.waitForSelector("#dl-hieu-nang-huan-luyen.is-open");
  await page.goBack();
  assert.equal(page.url(), base);
  await page.goForward();
  await page.waitForSelector("#dl-hieu-nang-huan-luyen.is-open");
  await page.goto(base + "kien-thuc-6/?source=share#dl-kien-thuc-6");
  await page.waitForURL(base + "kien-thuc/hieu-nang-huan-luyen/?source=share");
  await page.goto(root + "en/chuyen-nganh/dl/kien-thuc-6/#dl-hieu-nang-huan-luyen");
  await page.waitForURL(root + "en/specializations/dl/knowledge/training-performance/");
});

test("Khi tắt JavaScript, mục lục vẫn mở trang riêng của chủ đề", async (t) => {
  const page = await openPage(t, 1366, false);
  const base = root + "chuyen-nganh/dl/";
  await page.goto(base);
  await page.click('[data-knowledge-target="dl-hieu-nang-huan-luyen"]');
  await page.waitForURL(base + "kien-thuc/hieu-nang-huan-luyen/");
  assert.equal(await page.innerText("h1"), "Hiệu năng huấn luyện");
});

test("Điều hướng giữa các bước của dự án bằng chuột và bàn phím", async (t) => {
  const page = await openPage(t, 375);
  const project = root + "en/ai-engineering/?work=agent-budget-planner&step=";
  await page.goto(project + "2");
  const prev = page.locator('.study-pager [rel="prev"]');
  const next = page.locator('.study-pager [rel="next"]');
  assert.match(await next.innerText(), /3\/4/);
  await prev.press("Enter");
  await page.waitForURL(project + "1");
  await next.waitFor();
  assert.equal(await prev.count(), 0);
  await next.locator("svg").click();
  await page.waitForURL(project + "2");
  await page.goto(project + "4");
  await prev.waitFor();
  assert.equal(await next.count(), 0);
});

test("Menu điện thoại cuộn qua đủ các mục và không cắt nhãn ở hai mép", async (t) => {
  const page = await openPage(t, 375);
  await page.goto(root);
  const visible = () =>
    page.locator("#main-nav").evaluate((nav) => {
      const frame = nav.getBoundingClientRect();
      return [...nav.children].flatMap((link) => {
        const rect = link.getBoundingClientRect();
        if (rect.right <= frame.left + 1 || rect.left >= frame.right - 1) return [];
        if (rect.left < frame.left - 1 || rect.right > frame.right + 1) throw new Error(link.textContent);
        return [link.dataset.view];
      });
    });
  const reached = new Set(await visible());
  const next = page.locator('[data-nav-scroll="1"]');
  for (let turn = 0; turn < 4 && (await next.isEnabled()); turn++) {
    await next.click();
    await page.evaluate(() => new Promise((done) => requestAnimationFrame(() => requestAnimationFrame(done))));
    for (const view of await visible()) reached.add(view);
  }
  assert.equal(reached.size, await page.locator("#main-nav a").count());
});

test("Chuyển trang giữ vị trí mục vừa chạm trên menu điện thoại", async (t) => {
  const page = await openPage(t, 390);
  await page.goto(root);
  await page.tap('[data-nav-scroll="1"]');
  const paths = page.locator('#main-nav [data-view="paths"]');
  await page.waitForFunction(() => document.querySelector("#main-nav").scrollLeft > 0);
  const before = await paths.boundingBox();
  await paths.tap();
  await page.waitForURL(root + "huong-hoc/");
  await page.waitForSelector("#path-scope:enabled");
  assert.equal(await paths.getAttribute("aria-current"), "page");
  assert.ok(Math.abs((await paths.boundingBox()).x - before.x) < 1);
  assert.equal(await page.locator("#main-nav .arriving").count(), 0);
  await checkWidth(page);
});

test("Menu hiển thị đủ tám mục ở hai ngôn ngữ trên máy tính bảng và máy tính", async (t) => {
  const page = await openPage(t, 1406);
  for (const language of ["", "en/"]) {
    await page.goto(root + language);
    for (const width of [721, 761, 900, 901, 921, 961, 981, 1051, 1101, 1171, 1406]) {
      await page.setViewportSize({ width, height: 812 });
      await page.evaluate(() => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve))));
      const visible = await page.locator("#main-nav").evaluate((nav) => {
        const frame = nav.getBoundingClientRect();
        return [...nav.children].filter((link) => {
          const rect = link.getBoundingClientRect();
          return rect.left >= frame.left - 1 && rect.right <= frame.right + 1;
        }).length;
      });
      assert.equal(visible, 8, page.url() + " " + width);
      await checkWidth(page);
    }
  }
});

test("Trỏ vào menu chỉ tải trước khi mạng cho phép", async (t) => {
  const page = await openPage(t, 1406);
  // Không phụ thuộc vào ước lượng tốc độ mạng của máy chạy kiểm thử.
  await page.addInitScript(() => {
    Object.defineProperty(navigator, "connection", { value: JSON.parse(sessionStorage.getItem("testNetwork")) });
  });
  await page.clock.install();
  await page.goto(root);
  const link = page.locator('#main-nav [data-view="table"]');
  for (const network of [
    { effectiveType: "4g", saveData: false },
    { effectiveType: "2g", saveData: false },
    { effectiveType: "4g", saveData: true },
  ]) {
    await page.mouse.move(0, 0);
    await page.evaluate((value) => sessionStorage.setItem("testNetwork", JSON.stringify(value)), network);
    await page.reload();
    await page.waitForSelector("#open-search:not([hidden])");
    await link.hover();
    await page.clock.fastForward(200);
    const urls = await page.locator('link[rel="prefetch"]').evaluateAll((links) => links.map((el) => el.href));
    if (network.saveData || network.effectiveType === "2g") assert.deepEqual(urls, []);
    else assert.ok(urls.includes(root + "bang-hoc/"));
  }
});

test("Quay lại và Tiến tới giữ đúng trang và mục đang chọn", async (t) => {
  const page = await openPage(t, 1406);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  const checkPage = async (url, view) => {
    await page.waitForURL(url);
    await page.waitForSelector(`#main-nav [data-view="${view}"][aria-current="page"]`);
    if (view === "table") await page.waitForSelector(".board:not([aria-busy])");
    await page.evaluate(() => document.activeViewTransition?.finished);
    assert.equal(await page.getAttribute("body", "data-view"), view);
  };
  await page.goto(root);
  await checkPage(root, "roadmap");
  const url = root + "bang-hoc/";
  await page.click('#main-nav [data-view="table"]');
  await checkPage(url, "table");
  await page.goBack();
  await checkPage(root, "roadmap");
  await page.goForward();
  await checkPage(url, "table");
});

test("Bảng học phần có sẵn nội dung và liên kết khi tắt JavaScript", async (t) => {
  const page = await openPage(t, 375, false);
  await page.goto(root + "bang-hoc/");
  const rows = page.locator("#module-rows tr");
  await rows.first().waitFor();
  const count = await rows.count();
  assert.equal(await page.innerText("#active-filter"), count + " học phần");
  assert.equal(await page.locator("#module-rows a[data-module][href]").count(), count);
  await checkWidth(page);
});

async function delayResource(page, pattern) {
  let release;
  const gate = new Promise((resolve) => {
    release = resolve;
  });
  await page.route(pattern, async (route) => {
    await gate;
    await route.fallback();
  });
  return release;
}

for (const [width, path] of [
  [390, "bang-hoc/"],
  [1406, "en/modules/?stage=foundation&q=ML01"],
]) {
  test(`Bảng học phần giữ từ khóa nhập trước khi app.js tải xong ở ${width}px`, async (t) => {
    const page = await openPage(t, width);
    const release = await delayResource(page, "**/runtime/*/app.js");
    const url = new URL(path, root);
    try {
      await page.goto(url.href, { waitUntil: "commit" });
      assert.equal(await page.inputValue("#module-search"), url.searchParams.get("q") ?? "");
      await page.fill("#module-search", "ML02");
      await page.locator("#module-search").evaluate((input) => input.setSelectionRange(1, 3));
    } finally {
      release();
    }
    await page.waitForSelector(".board:not([aria-busy])");
    url.searchParams.set("q", "ML02");
    assert.equal(page.url(), url.href);
    assert.equal(await page.inputValue("#module-search"), "ML02");
    assert.deepEqual(
      await page.locator("#module-search").evaluate((input) => [input.selectionStart, input.selectionEnd]),
      [1, 3],
    );
    assert.deepEqual(await ids(page, "#module-rows"), ["ML02"]);
    assert.equal(await page.inputValue("#stage-filter"), url.searchParams.get("stage") ?? "");
  });
}

async function checkStaticList(page, filters, firstResult) {
  const status = page.locator("#page-status");
  await status.waitFor();
  const box = await status.boundingBox();
  assert.ok(box.y >= 0 && box.y + box.height <= page.viewportSize().height, page.url());
  assert.match(await status.innerText(), /danh sách mặc định|default list/);
  assert.ok(await page.locator(filters).isHidden());
  assert.ok(await page.locator(firstResult).first().isVisible());
  assert.equal(await page.locator('[aria-busy="true"], [data-view-loading]:visible').count(), 0);
  await checkWidth(page);
}

test("Bảng học phần giữ lần sửa cuối nếu app.js mất kết nối trong lúc nhập", async (t) => {
  const page = await openPage(t, 390);
  const pattern = "**/runtime/*/app.js";
  await page.route(pattern, (route) => route.abort("internetdisconnected"));
  const release = await delayResource(page, pattern);
  try {
    await page.goto(root + "bang-hoc/?q=ML01&track=ml", { waitUntil: "commit" });
    await page.fill("#module-search", "");
    assert.equal(page.url(), root + "bang-hoc/?track=ml");
    await page.fill("#module-search", "ML02");
  } finally {
    release();
  }
  await page.waitForSelector("#page-status");
  await page.unroute(pattern);
  await page.getByRole("button", { name: "Thử lại" }).click();
  await page.waitForSelector(".board:not([aria-busy]) #stage-filter:enabled");
  assert.equal(page.url(), root + "bang-hoc/?track=ml&q=ML02");
  assert.deepEqual(await ids(page, "#module-rows"), ["ML02"]);
});

test("Bảng học phần vẫn đọc được khi mất kết nối và áp dụng lại bộ lọc khi thử lại", async (t) => {
  const page = await openPage(t, 390);
  const url = root + "bang-hoc/?stage=foundation&q=ML02";
  for (const pattern of ["**/runtime/*/app.js", "**/assets/content/references-*.js"]) {
    const offline = (route) => route.abort("internetdisconnected");
    await page.route(pattern, offline);
    await page.goto(url);
    await checkStaticList(page, "#module-search", "#module-rows a[data-module]");
    assert.ok((await ids(page, "#module-rows")).length > 1);
    await page.unroute(pattern, offline);
    await page.getByRole("button", { name: "Thử lại" }).click();
    await page.waitForSelector(".board:not([aria-busy]) #stage-filter:enabled");
    assert.ok(await page.locator("#page-status").isHidden());
    assert.equal(page.url(), url);
    assert.equal(await page.inputValue("#module-search"), "ML02");
    assert.deepEqual(await ids(page, "#module-rows"), ["ML02"]);
  }
});

test("Dự án và Tài liệu báo lỗi ngay đầu trang khi bộ lọc chưa tải được", async (t) => {
  const page = await openPage(t, 375);
  await page.route("**/assets/content/references-*.js", (route) => route.abort("internetdisconnected"));
  for (const [path, filters, result] of [
    ["en/projects/?q=voicebox", "#project-search", "#project-cards .card a[href]"],
    ["tai-lieu/?scope=featured", "#resource-scope", "#resource-cards .card"],
  ]) {
    await page.goto(root + path);
    await checkStaticList(page, filters, result);
    assert.equal(await page.innerText("#page-status button"), path.startsWith("en/") ? "Retry" : "Thử lại");
    assert.equal(page.url(), root + path);
  }
});

test("Danh sách giai đoạn AI Engineering giữ nguyên vị trí khi công cụ xuất hiện", async (t) => {
  const page = await openPage(t, 1406);
  const release = await delayResource(page, "**/runtime/*/engineering/engineering.js");
  const phases = page.locator("#ae-phases");
  let before;
  try {
    await page.goto(root + "ai-engineering/", { waitUntil: "commit" });
    await phases.waitFor();
    assert.ok(await page.locator(".ae-progress").isHidden());
    before = await phases.boundingBox();
  } finally {
    release();
  }
  await page.waitForSelector(".ae-progress");
  assert.ok(Math.abs((await phases.boundingBox()).y - before.y) < 1);
});

test("Bảng học phần giữ nguyên vị trí khi kết quả lọc tải xong", async (t) => {
  const page = await openPage(t, 390);
  const release = await delayResource(page, "**/assets/content/references-*.js");
  const main = page.locator(".board-main");
  let before;
  try {
    await page.goto(root + "bang-hoc/?track=ml", { waitUntil: "commit" });
    await page.waitForSelector(".board [data-view-loading]");
    before = await main.boundingBox();
    assert.ok((await page.locator(".footer").boundingBox()).y >= page.viewportSize().height);
  } finally {
    release();
  }
  await page.waitForSelector(".board:not([aria-busy])");
  assert.ok(Math.abs((await main.boundingBox()).y - before.y) < 1);
});

test("Mở thẳng một bài không hiện mục lục và chỉ tải dữ liệu một lần", async (t) => {
  const page = await openPage(t, 390);
  const records = [];
  page.on("request", (request) => {
    const { pathname } = new URL(request.url());
    if (pathname.endsWith(".json")) records.push(pathname.split("/").at(-1));
  });
  const release = await delayResource(page, "**/runtime/*/engineering/engineering.js");
  try {
    await page.goto(root + "en/ai-engineering/?lesson=AE1904", { waitUntil: "commit" });
    await page.waitForSelector("#ae-reader");
    assert.equal(await page.innerText("#ae-reader"), "Loading…");
    assert.ok(await page.locator("#ae-overview").isHidden());
  } finally {
    release();
  }
  const title = page.locator("#study-title:focus");
  await title.waitFor();
  assert.equal(await title.evaluate((el) => getComputedStyle(el).outlineStyle), "none");
  assert.deepEqual(records.sort(), ["AE1904.json", "library.json"]);
});

test("Mở thẳng một bài vẫn có mục lục khi JavaScript không tải được", async (t) => {
  const page = await openPage(t, 390);
  for (const file of ["app.js", "engineering/engineering.js"]) {
    const pattern = "**/runtime/*/" + file;
    const offline = (route) => route.abort("internetdisconnected");
    await page.route(pattern, offline);
    await page.goto(root + "ai-engineering/?lesson=AE1904");
    await page.waitForSelector("#page-status");
    assert.ok(await page.locator("#ae-overview").isVisible(), file);
    assert.ok(await page.locator("#ae-reader").isHidden(), file);
    await page.unroute(pattern, offline);
  }
});

test("Liên kết đến kho dự án đặt tiêu đề nhóm dưới thanh menu", async (t) => {
  const page = await openPage(t, 390);
  await page.goto(root + "du-an/");
  const link = page.locator(".intro-link [data-code-catalog]").nth(4);
  const id = await link.getAttribute("data-code-catalog");
  const target = "#catalog-" + id;
  await link.tap();
  await page.waitForURL(root + "du-an/?catalog=" + id);
  await page.waitForSelector(target + ".is-target");
  const catalog = page.locator(target);
  const menu = await page.locator(".topbar").boundingBox();
  const offset = (await catalog.boundingBox()).y - menu.height;
  assert.ok(offset >= 0 && offset < 32, target + " " + offset);
  await page.goto(root + "en/projects/" + target);
  await page.waitForSelector(target + ".is-target");
  assert.equal(page.url(), root + "en/projects/?catalog=" + id);
});

test("Đổi ngôn ngữ ở bài thực hành vẫn giữ thanh trượt và ngưỡng đã chọn", async (t) => {
  const page = await openPage(t, 1366);
  await page.goto(root + "xu-the/continual-learning/?threshold=15#replay-gate");
  await page.waitForSelector("#replay-gate:visible");
  await page.click("#language-switch");
  await page.waitForURL(root + "en/trends/continual-learning/?threshold=15&section=replay-gate");
  await page.waitForSelector("#replay-gate:visible");
  assert.equal(await page.inputValue("#replay-gate input"), "15");
  assert.ok((await page.locator("#replay-gate").boundingBox()).y < page.viewportSize().height);
});

test("Lựa chọn trong Tài liệu được giữ khi dữ liệu tải xong", async (t) => {
  const page = await openPage(t, 1366);
  const release = await delayResource(page, "**/assets/content/references-*.js");
  try {
    await page.goto(root + "tai-lieu/", { waitUntil: "commit" });
    await page.selectOption("#resource-scope", "featured");
    assert.equal(page.url(), root + "tai-lieu/?scope=featured");
    assert.doesNotMatch(await page.innerText("#resource-count"), /Nên đọc trước/);
  } finally {
    release();
  }
  await page.waitForFunction(() => document.querySelector("#resource-count").textContent.includes("Nên đọc trước"));
  assert.equal(await page.inputValue("#resource-scope"), "featured");
});

test("Thêm tệp hoặc liên kết bằng một nút và thấy tài liệu của người khác mà không cần tài khoản", async (t) => {
  const page = await openPage(t, 1366);
  const api = "https://files.invalid";
  const files = [];
  const share = (name, content = { extension: "md", size: 9 }) => {
    const uploadedAt = Date.now();
    files.unshift({
      id: name,
      name,
      note: "",
      track: "ml",
      ...content,
      uploadedAt,
      addedOn: "2026-12-25",
    });
    return files[0];
  };
  let lists = 0;
  let online = true;
  // Bản build trong CI không có API. Gắn địa chỉ giả vào trang rồi trả lời thay function trên Neon.
  await page.route(root + "tai-lieu/", async (route) => {
    const html = await readFile(new URL("tai-lieu/index.html", output), "utf8");
    await route.fulfill({ contentType: "text/html", body: html.replace(/data-api="[^"]*"/, `data-api="${api}"`) });
  });
  await page.route(api + "/**", (route) => {
    const headers = {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Expose-Headers": "ETag",
      ETag: `"${files.length}"`,
    };
    if (route.request().url().endsWith("/events")) return route.fulfill({ status: 204, headers });
    if (route.request().method() === "POST") {
      const link = route.request().postData().includes("www.example.org/bai-bao");
      const item = link ? share("Bài báo", { url: "https://www.example.org/bai-bao" }) : share("Tệp của tôi");
      return route.fulfill({ status: 201, headers, json: item });
    }
    lists++;
    return online ? route.fulfill({ headers, json: files }) : route.abort();
  });
  await page.clock.install();
  const closed = page.waitForResponse(api + "/events");
  await page.goto(root + "tai-lieu/");
  await closed;
  assert.equal(await page.locator(".resource-search-row button:visible").count(), 1);
  // API không có luồng sự kiện thì trang không hỏi lại liên tục.
  await page.clock.runFor(60000);
  assert.equal(lists, 1);

  await page.click("#resource-upload");
  await page.setInputFiles("#upload-form [name=file]", {
    name: "Tệp_của_tôi.md",
    mimeType: "",
    buffer: Buffer.from("# AI"),
  });
  assert.equal(await page.inputValue("#upload-form [name=name]"), "Tệp của tôi");
  await page.click("#upload-submit");
  const first = page.locator("#resource-cards .card h2").first();
  await first.filter({ hasText: "Tệp của tôi" }).waitFor();
  const links = page.locator("#resource-cards .card").first().getByRole("link");
  const file = `${api}/${encodeURIComponent("Tệp của tôi")}`;
  assert.deepEqual(
    await links.evaluateAll((nodes) => nodes.map((node) => [node.textContent, node.href, node.target])),
    [
      ["Xem tài liệu", file + "?view=1", "_blank"],
      ["Tải xuống", file, ""],
    ],
  );

  // Dán liên kết thì bỏ tệp vừa chọn cùng tên gợi ý từ tệp đó.
  await page.click("#resource-upload");
  await page.setInputFiles("#upload-form [name=file]", { name: "nham.md", mimeType: "", buffer: Buffer.from("# AI") });
  const tryLink = async (address) => {
    await page.fill("#upload-form [name=url]", address);
    await page.click("#upload-submit");
    return page.textContent("#upload-error");
  };
  assert.match(await tryLink("chưa phải liên kết"), /Liên kết chưa đúng/);
  assert.equal(await page.textContent("#upload-filename"), "Chưa chọn tệp");
  assert.equal(await page.inputValue("#upload-form [name=name]"), "");
  assert.match(await tryLink("github.com/cathrynlavery/diagram-design"), /đã có trong thư viện/);
  await page.fill("#upload-form [name=name]", "Bài báo");
  await tryLink("www.example.org/bai-bao");
  await first.filter({ hasText: "Bài báo" }).waitFor();
  assert.match(await page.locator("#resource-cards .card-meta").first().textContent(), /^example\.org · /);
  assert.deepEqual(await links.evaluateAll((nodes) => nodes.map((node) => [node.textContent, node.href, node.rel])), [
    ["Mở tài liệu", "https://www.example.org/bai-bao", "ugc nofollow noopener noreferrer"],
  ]);

  share("Tệp của người khác");
  const returnToTab = () => page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await returnToTab();
  await first.filter({ hasText: "Tệp của người khác" }).waitFor();
  assert.equal(lists, 2);
  // Danh sách không đổi thì trang giữ nguyên các thẻ đang hiện.
  const shown = await first.elementHandle();
  await Promise.all([page.waitForResponse(api + "/"), returnToTab()]);
  await page.evaluate(() => new Promise(requestAnimationFrame));
  assert.equal(await shown.evaluate((node) => node.isConnected), true);

  online = false;
  await returnToTab();
  await page.locator("#upload-status.is-error").waitFor();
  online = true;
  await page.clock.runFor(3000);
  await page.locator("#upload-status:empty").waitFor({ state: "attached" });
});

test("Có thể đọc sơ đồ và mở chuỗi khi tắt JavaScript", async (t) => {
  const page = await openPage(t, 375, false);
  await page.goto(root + "so-do/tien-quyet/ML01/");
  assert.match(await page.innerText("#dependency-current-title"), /baseline/i);
  await page.click("[data-open-chain]");
  await page.waitForSelector('.graph-goal[data-module="ML01"]');
  await checkWidth(page);
});

test("Diagram Design trong thư viện và danh sách bài theo chuyên ngành", async (t) => {
  const page = await openPage(t, 375);
  await page.goto(root + "tai-lieu/?q=diagram-design&track=agents");
  await page.waitForFunction(() => document.querySelectorAll("#resource-cards .card").length === 1);
  assert.equal(await page.getAttribute("#resource-cards a", "href"), "https://github.com/cathrynlavery/diagram-design");
  await page.goto(root + "du-an/?q=diagram-design");
  const catalog = page.locator("#catalog-diagram-design");
  await page.waitForFunction(() => document.querySelectorAll("#code-catalogs .code-card").length === 3);
  assert.deepEqual(await catalog.locator(".lesson-id").allTextContents(), ["DD001", "DD002", "DD003"]);
  await checkWidth(page);
  await page.selectOption("#project-track", "rag");
  await page.waitForFunction(() => document.querySelectorAll("#code-catalogs .code-card").length === 1);
  assert.equal(await catalog.locator(".lesson-id").textContent(), "DD001");
});

for (const [id, flow, topic] of [
  ["DD001", "rag", "8 am [1]"],
  ["DD002", "agents", "tools/call"],
  ["DD003", "harness", "Retried?"],
]) {
  test(`${id} mở từ Ctrl+K, tải đúng mã sơ đồ rồi quay về đúng một bài`, async (t) => {
    const page = await openPage(t, 375);
    const card = page.locator("#catalog-diagram-design .code-card");
    const example = page.locator(".workflow-example");
    const name = id.toLowerCase();
    await page.goto(root);
    await page.keyboard.press("Control+k");
    await page.fill("#global-search", id);
    const selected = page.locator('#global-results [aria-selected="true"]');
    await selected.waitFor();
    assert.equal(await selected.getAttribute("href"), "du-an/?q=" + id);
    assert.equal(await selected.getAttribute("target"), null);
    await page.press("#global-search", "Enter");
    await page.waitForURL(root + "du-an/?q=" + id);
    await page.waitForFunction(() => document.querySelectorAll("#code-catalogs .code-card").length === 1);
    assert.equal(await card.locator(".lesson-id").textContent(), id);
    const source = await card.locator("[download]").getAttribute("href");
    assert.equal(source, `assets/docs/${name}-vi.html`);
    await card.locator("a:not([download])").click();
    await page.waitForURL(root + "so-do/quy-trinh/" + flow + "/");
    assert.equal(await example.locator('[download][href$=".html"]').getAttribute("href"), source);
    await checkWidth(page);
    await page.click("#language-switch");
    await page.waitForURL(root + "en/diagrams/workflows/" + flow + "/");
    await example.locator("img").evaluate((img) => img.decode());
    assert.equal(await example.locator("img").getAttribute("src"), `../assets/docs/${name}-en.svg`);
    await checkWidth(page);
    // Chrome bỏ qua page.route khi tải tệp. Dùng fetch để kiểm tra URL dưới /preview/.
    const file = example.locator('[download][href$=".html"]');
    assert.equal(await file.getAttribute("href"), `../assets/docs/${name}-en.html`);
    const html = await file.evaluate(async (link) => (await fetch(link.href)).text());
    assert.match(html, /<html lang="en">/);
    assert.ok(html.includes(topic));
    assert.ok(html.includes(await readFile(new URL(`assets/docs/${name}-en.svg`, output), "utf8")));
    assert.doesNotMatch(html, /<script|<link|\bsrc=/i);
    if (id === "DD003") {
      const mermaid = example.locator('[download="retry.mmd"]');
      const text = await mermaid.evaluate(async (link) => (await fetch(link.href)).text());
      assert.match(text, /retried -->\|No · Retry\| call/);
      assert.match(text, /retried -->\|Yes\| stop/);
    }
    await example.locator(".example-links a:not([target])").click();
    await page.waitForURL(root + "en/projects/?q=" + id);
    await page.waitForFunction(() => document.querySelectorAll("#code-catalogs .code-card").length === 1);
    assert.equal(await card.locator(".lesson-id").textContent(), id);
    assert.equal(await card.locator("a:not([download])").getAttribute("href"), "diagrams/workflows/" + flow + "/");
  });
}

test("Tài liệu và tìm kiếm mở thẳng kho GitHub Visualize", async (t) => {
  const page = await openPage(t, 375);
  const repo = "https://github.com/Aaryan1524/Visualize";
  for (const path of ["tai-lieu/", "en/resources/"]) {
    await page.goto(root + path + "?q=visualize");
    const cards = page.locator("#resource-cards .card").filter({ has: page.locator("h2", { hasText: /^Visualize/ }) });
    await cards.getByText("Visualize", { exact: true }).waitFor();
    assert.equal(await cards.count(), 1);
    assert.equal(await cards.locator("a").getAttribute("href"), repo);
    await checkWidth(page);
    await page.keyboard.press("Control+k");
    await page.fill("#global-search", "Visualize");
    const selected = page.locator('#global-results [aria-selected="true"]');
    await selected.waitFor();
    assert.equal(await selected.getAttribute("href"), repo);
  }
});

test("Thư viện, tìm kiếm, chi tiết và bộ lọc dự án tải đúng phần dữ liệu", async (t) => {
  const page = await openPage(t, 375);
  await page.goto(root + "tai-lieu/?track=ml&scope=featured");
  await page.waitForSelector("#resource-search");
  assert.ok(await page.locator("#resource-cards .card").count());
  assert.equal(
    await page.evaluate(() =>
      performance.getEntriesByType("resource").some(({ name }) => /content\/(catalog|details)-/.test(name)),
    ),
    false,
  );
  await page.click("#open-search");
  await page.fill("#global-search", "ML14");
  await page.click('[data-search-module="ML14"]');
  await page.waitForSelector("#details[open] .detail-resources a");
  assert.doesNotMatch(await page.innerText("#details"), /undefined/);
  await page.goto(root + "en/projects/?q=voicebox");
  await page.waitForSelector("#project-search");
  await page.waitForSelector("#catalog-voicebox .code-card");
  await checkWidth(page);
});
