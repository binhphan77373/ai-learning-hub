import { guideSectionId, moduleHref, projectHref, topicPath } from "../core/routes.js";

export function createArticleViews(model) {
  const {
    esc,
    t,
    html,
    href,
    english,
    icon,
    levels,
    guides,
    knowledge,
    trends,
    mapData,
    stages,
    reading,
    projects,
    guideById,
    trackById,
    moduleById,
    modulesByTrack,
    sourceById,
    projectById,
    trendById,
    projectPlans,
    stageIndex,
    prerequisiteLinks,
    sourceAnchor,
    sourceLinks,
    detailList,
    projectModuleSummary,
  } = model;

  const { research } = guides;
  const trendDateFormat = new Intl.DateTimeFormat(english ? "en-GB" : "vi-VN", { dateStyle: "long", timeZone: "UTC" });

  function renderGuideIndex() {
    return guides.groups
      .map(
        ([title, ids]) =>
          `<section class="guide-group">
        <h2>${esc(title)}</h2>
        <div class="guide-cards">${ids
          .split(" ")
          .map((id) => {
            const track = trackById.get(id);
            const count = modulesByTrack.get(id).length;
            return html`<a class="guide-card" href="${href(`chuyen-nganh/${id}/`)}">
            <span class="card-icon tone-${track.tone}">${icon(track.icon)}</span>
            <strong>${esc(track.name)}</strong>
            <span class="guide-summary">${esc(track.description)}</span>
            <span class="guide-count">${count} học phần · ${(knowledge[id] ?? []).length} chủ đề</span>
          </a>`;
          })
          .join("")}</div>
      </section>`,
      )
      .join("");
  }

  function renderGuide(id) {
    const guide = guideById.get(id);
    const track = trackById.get(id);
    const project = projectById.get(guide.project);
    const optionalStart = guide.optionalFrom
      ? guide.steps.findIndex((step) => step.modules[0] === guide.optionalFrom)
      : guide.steps.length;
    const renderSteps = (steps) =>
      steps
        .map(
          (step) => `
      <li class="guide-step">
        <h3>${esc(step.title)}</h3>
        <p>${esc(step.body)}</p>
        <ul class="step-sources">${step.reading
          .map(
            ({ id, note }) =>
              `<li>${esc(note)}${/[.!?]$/.test(note) ? "" : "."} ${sourceAnchor(sourceById.get(id))}</li>`,
          )
          .join("")}</ul>
        ${prerequisiteLinks(step.modules, "")}
      </li>`,
        )
        .join("");
    return html`
      <p class="guide-breadcrumb"><a href="./">Lộ trình</a> / ${esc(track.name)}</p>
      <article>
        <header class="guide-header roadmap-pet-host">
          <div class="roadmap-pet-dock"></div>
          <h1 id="guide-title" tabindex="-1">${esc(guide.title)}</h1>
          <p>${esc(guide.start)}</p>
        </header>
        <div class="guide-layout specialization-layout">
          <aside class="guide-aside">
            <nav class="guide-resources" aria-labelledby="${id}-guide-resources">
              <h2 id="${id}-guide-resources">Tài nguyên chuyên ngành</h2>
              <ul>
                ${research[id] ? html`<li><a href="${href(`chuyen-nganh/${id}/nghien-cuu/#${guideSectionId(id, "nghien-cuu", english)}`)}">${icon("flask")}<span>Nghiên cứu chuyên sâu</span></a></li>` : ""}
                <li><a href="${href(`chuyen-nganh/${id}/kien-thuc/#${guideSectionId(id, "kien-thuc", english)}`)}">${icon("list")}<span>Bản đồ kiến thức</span></a></li>
                <li><a href="${href(`so-do/tien-quyet/${guide.steps.find((step) => step.modules.length).modules[0]}/`)}">${icon("network")}<span>Sơ đồ tiên quyết</span></a></li>
                <li><a href="${href(`bang-hoc/?track=${id}`)}">${icon("all")}<span>Tra bảng học phần</span></a></li>
              </ul>
            </nav>
            <section><h2>Sản phẩm thực hành</h2><p>${esc(guide.outcome)}</p>${
              project
                ? html`<a class="button secondary" href="${href(projectHref(project.id))}" data-project="${project.id}">Xem đề bài dự án</a>`
                : ""
            }</section>
            <section><h2>Điểm cần kiểm chứng</h2><p>${esc(guide.check)}</p></section>
            <section><h2>Học tiếp</h2><ul class="related-links">${guide.related
              .map(
                (related) =>
                  `<li><a href="${href(`chuyen-nganh/${related}/`)}">${esc(trackById.get(related).name)}</a></li>`,
              )
              .join("")}</ul></section>
          </aside>
          <section class="guide-body" aria-labelledby="guide-sequence">
            <h2 id="guide-sequence">Thứ tự học</h2>
            <ol>${renderSteps(guide.steps.slice(0, optionalStart))}</ol>
            ${
              optionalStart < guide.steps.length
                ? html`<details class="research-topic guide-optional">
              <summary>Nâng cao, tùy chọn</summary>
              <ol start="${optionalStart + 1}">${renderSteps(guide.steps.slice(optionalStart))}</ol>
            </details>`
                : ""
            }
            ${research[id] ? renderGuideResearch(id) : ""}
            ${knowledgeSection(id)}
          </section>
        </div>
      </article>`;
  }

  function renderGuideResearch(id) {
    return html`<section class="guide-research" id="${guideSectionId(id, "nghien-cuu", english)}" tabindex="-1" aria-labelledby="${id}-research-title">
      <header class="roadmap-pet-subheading">
        <h2 id="${id}-research-title">Nghiên cứu chuyên sâu</h2>
        <div class="roadmap-pet-dock"></div>
      </header>
      ${research[id]
        .map(
          ({ title, paragraphs, table, refs }, index) => html`
        <details class="research-topic"${index === 0 ? " open" : ""}>
          <summary>${esc(title)}</summary>
          <div class="research-body">
            ${paragraphs.map((paragraph) => `<p>${esc(paragraph)}</p>`).join("")}
            ${
              table
                ? `<div class="research-table" role="region" aria-label="${esc(table.caption)}" tabindex="0">
              <table>
                <caption>${esc(table.caption)}</caption>
                <thead><tr>${table.headings.map((heading) => `<th scope="col">${esc(heading)}</th>`).join("")}</tr></thead>
                <tbody>${table.rows
                  .map(
                    ([label, ...cells]) => `
                  <tr><th scope="row">${esc(label)}</th>${cells.map((cell) => `<td>${esc(cell)}</td>`).join("")}</tr>
                `,
                  )
                  .join("")}</tbody>
              </table>
            </div>`
                : ""
            }
            <ul class="research-sources" aria-label="Tài liệu gốc">
              ${refs.map((ref) => `<li>${sourceAnchor(sourceById.get(ref))}</li>`).join("")}
            </ul>
          </div>
        </details>`,
        )
        .join("")}
    </section>`;
  }

  // Bản đồ kiến thức: chủ đề → các mục cần nắm, kèm học phần liên quan. Không có JavaScript, mục lục là
  // các liên kết neo và mọi chủ đề hiện đầy đủ; guide-controls.js chuyển thành mục lục cạnh khung chi tiết
  // khi đủ rộng, hoặc danh sách mở từng chủ đề trên màn hình hẹp.
  const knowledgeTopicId = (id, topic, inEnglish = english) => `${id}-${inEnglish ? topic.englishId : topic.id}`;
  const knowledgeAnchor = (id, topic) => href(`chuyen-nganh/${id}/#${knowledgeTopicId(id, topic)}`);
  const knowledgeLabel = (topic, index) =>
    html`<span class="knowledge-number">${String(index + 1).padStart(2, "0")}</span><span class="knowledge-name">${esc(topic.title)}</span><span class="knowledge-count">${topic.items.length} mục</span>`;

  function knowledgeSection(id) {
    const topics = knowledge[id] ?? [];
    if (!topics.length) return "";
    const itemCount = topics.reduce((sum, topic) => sum + topic.items.length, 0);
    const moduleCount = new Set(topics.flatMap((topic) => topic.modules)).size;
    return html`<section class="knowledge" id="${guideSectionId(id, "kien-thuc", english)}" aria-labelledby="${id}-kien-thuc-title">
      <header class="roadmap-pet-subheading">
        <h2 id="${id}-kien-thuc-title">Bản đồ kiến thức</h2>
        <div class="roadmap-pet-dock"></div>
      </header>
      <p class="knowledge-intro">${topics.length} chủ đề · ${itemCount} mục kiến thức · ${moduleCount} học phần liên quan. Chọn một chủ đề để xem các mục cần nắm.</p>
      <div class="knowledge-controls" hidden>
        <label class="search-field">${icon("search")}
          <input type="search" data-knowledge-search aria-label="Tìm trong bản đồ kiến thức" aria-controls="${id}-kien-thuc-list" placeholder="Tìm chủ đề, khái niệm, mã học phần…" />
        </label>
      </div>
      <p class="knowledge-status" role="status" data-knowledge-status></p>
      <div class="knowledge-explorer">
        <nav class="knowledge-toc" aria-label="Danh sách chủ đề"><ol>${topics
          .map(
            (topic, index) =>
              `<li><a href="${knowledgeAnchor(id, topic)}" data-knowledge-target="${knowledgeTopicId(id, topic)}">${knowledgeLabel(topic, index)}</a></li>`,
          )
          .join("")}</ol></nav>
        <ol class="knowledge-topics" id="${id}-kien-thuc-list">${topics
          .map(
            (topic, index) => `<li class="knowledge-topic${index ? "" : " is-open"}" id="${knowledgeTopicId(id, topic)}"
            data-other-topic="${knowledgeTopicId(id, topic, !english)}">
          <h3 class="knowledge-heading"><button type="button" class="knowledge-trigger" disabled>${knowledgeLabel(topic, index)}</button></h3>
          ${knowledgeDetail(id, topic, topics[index - 1], topics[index + 1])}
        </li>`,
          )
          .join("")}</ol>
      </div>
    </section>`;
  }

  function projectOutcomes(project) {
    return [
      [t("Sản phẩm cần nộp"), esc(project.deliver)],
      [t("Tiêu chí đánh giá"), esc(project.evals)],
    ];
  }

  function projectSources(project) {
    return (
      (project.examples.length ? sourceLinks(project.examples, t("Mã mẫu, notebook và bộ dữ liệu")) : "") +
      sourceLinks(project.refs)
    );
  }

  function continualLink() {
    return html`<a class="button secondary" href="${href("xu-the/continual-learning/")}">${icon("flask")} Chuyên đề học liên tục</a>`;
  }

  function studyLinks(id) {
    const article = id === "ML14" || id === "P41" ? continualLink() : "";
    return (
      article +
      model.engineering
        .filter((phase) => phase.project === id || phase.modules.includes(id))
        .map(
          (phase) =>
            html`<a class="button secondary" href="ai-engineering/?phase=${phase.id}">${icon("terminal")} AI Engineering · ${phase.id}</a>`,
        )
        .join("")
    );
  }

  function renderProjectPage(id) {
    const project = projectById.get(id);
    const track = trackById.get(project.track);
    const index = projects.indexOf(project);
    const previous = projects[index - 1];
    const next = projects[index + 1];
    const projectLink = ({ id, name }) => `<span><span class="lesson-id">${id}</span> ${esc(name)}</span>`;
    const plan = projectPlans[id];
    const steps = plan
      ? [
          [t("Chạy bản tối thiểu"), plan.scope],
          [t("So với đối chứng"), plan.baseline],
          [t("Kiểm thử và đo lỗi"), plan.verification],
          [t("Đóng gói kết quả"), plan.deliverables],
        ]
      : [];
    return html`<article>
      <p class="guide-breadcrumb"><a href="${href("du-an/")}">Dự án</a> / ${id}</p>
      <header class="guide-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <span class="lesson-id">${id} · ${esc(track.name)}</span>
        <h1 id="project-page-title" tabindex="-1">${esc(project.name)}</h1>
        <p>${esc(project.data)}</p>
      </header>
      <div class="guide-layout">
        <section class="guide-body">
          ${
            steps.length
              ? html`<h2>Kế hoạch thực hành</h2><ol class="project-plan">${steps
                  .map(([title, body]) => `<li class="guide-step"><h3>${esc(title)}</h3><p>${esc(body)}</p></li>`)
                  .join("")}</ol>`
              : html`<h2>Đề bài thực hành</h2>${detailList(projectOutcomes(project))}`
          }
          ${projectSources(project)}
          <div class="detail-actions">${studyLinks(id)}</div>
        </section>
        <aside class="guide-aside" aria-label="Thông tin dự án">
          <section><h2>Học phần yêu cầu trực tiếp</h2>
            <p>${esc(projectModuleSummary(project))}</p>
            ${prerequisiteLinks(project.prereq, t("Có thể bắt đầu ngay."))}
          </section>
          ${plan ? html`<section><h2>Đầu ra và cách đánh giá</h2>${detailList(projectOutcomes(project))}</section>` : ""}
          <a class="button secondary" href="${href(`chuyen-nganh/${track.id}/`)}">Xem lộ trình ${esc(track.name)}</a>
        </aside>
      </div>
      ${
        previous || next
          ? html`<nav class="project-neighbors" aria-label="Điều hướng dự án">
        ${
          previous
            ? html`<a class="button secondary" rel="prev" href="${href(projectHref(previous.id))}">
          <strong>Dự án trước</strong>${projectLink(previous)}</a>`
            : ""
        }
        ${
          next
            ? html`<a class="button secondary" rel="next" href="${href(projectHref(next.id))}">
          <strong>Dự án tiếp theo</strong>${projectLink(next)}</a>`
            : ""
        }
      </nav>`
          : ""
      }
    </article>`;
  }
  function trendUpdated({ updated }) {
    return html`<p class="trend-updated">Cập nhật <time datetime="${esc(updated)}">${trendDateFormat.format(new Date(updated))}</time></p>`;
  }

  function renderTrends() {
    const featured = trendById.get("harness");
    const flow = mapData.flows.find(({ id }) => id === featured?.flow);
    const preview = flow
      ? html`<div class="trend-preview">
        <a href="${href(`so-do/quy-trinh/${flow.id}/`)}">${icon("network")} Xem sơ đồ quy trình</a>
        <ol>${flow.steps.map(([title]) => `<li>${esc(title)}</li>`).join("")}</ol>
      </div>`
      : "";
    const feature = featured
      ? html`<section class="trend-feature" aria-labelledby="trend-feature-title">
      <div class="trend-feature-copy">
        <h2 id="trend-feature-title">${esc(featured.name)}</h2>
        ${trendUpdated(featured)}
        <p>${esc(featured.summary)}</p>
        <a class="button trend-feature-button" href="${href(`xu-the/${featured.id}/`)}">Đọc bài về harness</a>
      </div>
      ${preview}
    </section>`
      : "";

    const categories = {
      agents: t("Agent và đánh giá"),
      safety: t("Agent và đánh giá"),
      sys: t("Mô hình và triển khai"),
      gen: t("Đa phương thức và robotics"),
      robot: t("Đa phương thức và robotics"),
    };
    const groupedTrends = new Map();
    for (const trend of trends) {
      if (trend.id === featured?.id) continue;
      const category = categories[trend.track] ?? trackById.get(trend.track).name;
      if (!groupedTrends.has(category)) groupedTrends.set(category, []);
      groupedTrends.get(category).push(trend);
    }
    const cards = [...groupedTrends]
      .map(([name, items]) => {
        const cards = items
          .map((trend) => {
            const track = trackById.get(trend.track);
            return `<a class="trend-card tone-${track.tone}" href="${href(`xu-the/${trend.id}/`)}">
            <span class="card-icon">${icon(track.icon)}</span>
            <h3>${esc(trend.name)}</h3>
            ${trendUpdated(trend)}
            <p>${esc(trend.summary)}</p>
          </a>`;
          })
          .join("");
        return `<section class="trend-group">
          <h2>${esc(name)}</h2>
          <div class="trend-grid">${cards}</div>
        </section>`;
      })
      .join("");
    return { feature, cards };
  }

  function renderReplayGate() {
    // P41, seed 42, threshold 10. Validation scores just before the first repair at T4.
    const scores = [
      [96, 38],
      [71, 96],
      [71, 56],
    ];
    return html`<section id="replay-gate" aria-labelledby="replay-title" hidden>
      <h3 id="replay-title">Chọn miền cần phát lại</h3>
      <p>Bảng dùng điểm xác thực ngay sau khi học miền 4 trong lần chạy P41 với hạt giống 42 và ngưỡng 10. Thanh trượt chỉ thay đổi quyết định phát lại đầu tiên ở miền 4. Muốn thử ngưỡng mới từ đầu, hãy chạy lại mã Python.</p>
      <label for="replay-threshold">Ngưỡng giảm (điểm phần trăm)</label>
      <div class="gate-controls">
        <input type="range" min="0" max="100" value="10" id="replay-threshold">
        <output for="replay-threshold">10</output>
        <div class="gate-presets">${[10, 15, 58].map((n) => `<button type="button" value="${n}">${n}</button>`).join("")}</div>
      </div>
      <div class="gate-results" aria-live="polite" aria-atomic="true">
        <table>
          <thead><tr><th scope="col">Miền</th><th scope="col">Mốc</th><th scope="col">Hiện tại</th><th scope="col">Lượt lấy mẫu</th></tr></thead>
          <tbody>${scores
            .map(
              ([reference, current], i) => `<tr data-reference="${reference}" data-current="${current}">
            <th scope="row">T${i + 1}</th><td>${reference}%</td><td>${current}% <span>(${current > reference ? "+" : "−"}${Math.abs(current - reference)})</span></td><td><strong></strong></td>
          </tr>`,
            )
            .join("")}</tbody>
        </table>
        <p data-replay>Trong 30 bước cập nhật, chọn 180 lần từ bộ nhớ cũ và 60 lần từ miền mới. Có thể chọn lại cùng một mẫu.</p>
        <p data-skip>Chưa có miền nào giảm quá ngưỡng. Bỏ qua vòng phát lại này.</p>
      </div>
    </section>`;
  }

  function renderTrendPage(id, section) {
    const trend = trendById.get(id);
    const track = trackById.get(trend.track);
    const flow = mapData.flows.find(({ id }) => id === trend.flow);
    const articlePath = `xu-the/${id}`;
    const chapters = trend.study.map(([title, body, ...points], index) => ({
      title,
      body,
      points,
      anchor: `phan-${index + 1}`,
    }));
    const jumpLinks = [
      ...chapters,
      { title: t("Thực hành"), anchor: "thuc-hanh" },
      { title: t("Học phần liên quan"), anchor: "hoc-phan" },
      { title: t("Tài liệu gốc"), anchor: "tai-lieu" },
    ];
    const heading = (anchor, title) => `<h2 id="${href(`${articlePath}/${anchor}`)}" tabindex="-1">${esc(title)}</h2>`;
    const chaptersHtml = chapters
      .map(({ anchor, title, body, points }) => {
        const list = points.length
          ? `<ul class="trend-points">${points.map((point) => `<li>${esc(point)}</li>`).join("")}</ul>`
          : "";
        return `<section>${heading(anchor, title)}<p>${esc(body)}</p>${list}</section>`;
      })
      .join("");
    const projectLinks = trend.projects
      .map(
        (id) =>
          `<a class="trend-project-link" href="${href(projectHref(id))}"><span class="lesson-id">${id}</span> ${esc(projectById.get(id).name)}</a>`,
      )
      .join("");
    const readingList = trend.refs
      .map((id) => {
        const source = sourceById.get(id);
        return `<li>${sourceAnchor(source)}<p>${esc(source.note)}</p></li>`;
      })
      .join("");
    return html`<article>
      <nav class="trend-breadcrumb" aria-label="Vị trí bài viết">
        <a href="${href("xu-the/")}">Xu thế AI</a>
        <span aria-hidden="true">/</span>
        <a href="${href(`chuyen-nganh/${track.id}/`)}">${esc(track.name)}</a>
      </nav>
      <header class="trend-article-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <h1 id="trend-title" tabindex="-1">${esc(trend.name)}</h1>
        ${trendUpdated(trend)}
        <p>${esc(trend.summary)}</p>
      </header>
      <div class="trend-article-layout">
        <nav class="trend-toc" aria-labelledby="trend-toc-title">
          <h2 id="trend-toc-title">Trong bài</h2>
          <ul>${jumpLinks
            .map(({ anchor, title }) => {
              const destination = `${articlePath}/${anchor}`;
              return `<li><a href="${href(destination)}/#${href(destination)}"${section === destination ? ' aria-current="location"' : ""}>${esc(title)}</a></li>`;
            })
            .join("")}</ul>
        </nav>
        <div class="trend-body">
          ${chaptersHtml}
          <section class="trend-practice">
            ${heading("thuc-hanh", t("Thực hành"))}
            <p>${esc(trend.practice)}</p>
            ${id === "continual-learning" ? renderReplayGate() : ""}
            <div class="trend-project-links">
              ${projectLinks}
              ${id === "continual-learning" ? html`<a class="trend-project-link" download href="${model.sourceUrl(sourceById.get("labcontinual").url)}">${icon("download")} <span>Tải mã Python</span></a>` : ""}
            </div>
            ${
              trend.example
                ? html`<details class="trend-example">
              <summary>Đối chiếu kết quả P41</summary>
              <p>${esc(trend.example)}</p>
            </details>`
                : ""
            }
            ${flow ? html`<a class="trend-flow-link" href="${href(`so-do/quy-trinh/${flow.id}/`)}">${icon("network")} Xem sơ đồ quy trình</a>` : ""}
          </section>
          <section class="trend-modules">
            ${heading("hoc-phan", t("Học phần liên quan"))}
            ${prerequisiteLinks(trend.modules)}
          </section>
          <section class="trend-reading">
            ${heading("tai-lieu", t("Tài liệu gốc"))}
            ${trend.credit ? `<p>${esc(trend.credit)}</p>` : ""}
            <ul>${readingList}</ul>
          </section>
        </div>
      </div>
    </article>`;
  }

  function renderModule(id, standalone = false) {
    const module = moduleById.get(id);
    const track = trackById.get(module.track);
    const fields = [
      [t("Kiến thức tiên quyết"), prerequisiteLinks(module.prereq, t("Có thể bắt đầu ngay."))],
      [t("Kiến thức cần học"), esc(module.skills)],
      [t("Công cụ thực hành"), esc(module.tools)],
      [t("Bài thực hành"), esc(module.practice)],
      [t("Kết quả cần kiểm chứng"), esc(module.result)],
    ];
    const heading = standalone
      ? `<h1 id="module-title">${esc(module.name)}</h1>`
      : `<h2 id="detail-title">${esc(module.name)}</h2>`;
    return html`${heading}
      <div class="detail-meta"><span class="level ${levels[module.stage]}">${t(module.stage)}</span>
        ${stageIndex.has(module.id) ? html`<span>Nền tảng chung · chặng ${stageIndex.get(module.id) + 1}: ${esc(stages[stageIndex.get(module.id)].title)}</span>` : ""}</div>
      <div class="detail-actions">
        <a class="button secondary" href="${href(`so-do/tien-quyet/${module.id}/`)}" data-close-detail>${icon("network")} Xem sơ đồ tiên quyết</a>
        <a class="button secondary" href="${href(`chuyen-nganh/${track.id}/`)}" data-close-detail>${icon("book")} Hướng dẫn chuyên ngành</a>
        ${studyLinks(id)}
      </div>
      ${detailList(fields)}${sourceLinks(module.refs, undefined, standalone ? 2 : 3)}
    `;
  }

  function knowledgeDetail(id, topic, previous, next) {
    const step = (target, direction) =>
      target
        ? html`<a class="button secondary knowledge-step" rel="${direction < 0 ? "prev" : "next"}" href="${knowledgeAnchor(id, target)}" data-knowledge-step="${direction}">${direction < 0 ? html`<span aria-hidden="true">←</span> Chủ đề trước` : html`Chủ đề sau <span aria-hidden="true">→</span>`}</a>`
        : "";
    return html`<div class="knowledge-detail" id="${knowledgeTopicId(id, topic)}-chi-tiet">
      <ul class="knowledge-items">${topic.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
      <p class="knowledge-label">Học phần liên quan</p>
      ${prerequisiteLinks(topic.modules)}
      <div class="knowledge-actions">
        ${step(previous, -1)}
        <a class="knowledge-link" href="${href(`chuyen-nganh/${id}/${topicPath(topic, english)}/`)}">Mở trang chủ đề</a>
        ${step(next, 1)}
      </div>
    </div>`;
  }

  function renderTopic(id, topic) {
    const name = trackById.get(id).name;
    return html`<article>
      <nav class="guide-breadcrumb" aria-label="Vị trí bài viết">
        <a href="${href(`chuyen-nganh/${id}/`)}">${esc(name)}</a> /
        <a href="${href(`chuyen-nganh/${id}/kien-thuc/#${guideSectionId(id, "kien-thuc", english)}`)}">Bản đồ kiến thức</a>
      </nav>
      <header class="guide-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <h1 id="${id}-${english ? topic.englishId : topic.id}">${esc(topic.title)}</h1>
      </header>
      <div class="guide-layout">
        <section class="guide-body">
          <h2>Kiến thức cần học</h2>
          <ul class="knowledge-items">${topic.items.map((item) => `<li>${esc(item)}</li>`).join("")}</ul>
          <h2>Học phần liên quan</h2>
          ${prerequisiteLinks(topic.modules)}
          ${topic.id === "hoc-lien-tuc" ? `<div class="detail-actions">${continualLink()}</div>` : ""}
        </section>
      </div>
    </article>`;
  }

  function renderModulePage(id) {
    const module = moduleById.get(id);
    const track = trackById.get(module.track);
    const neighbors = modulesByTrack.get(track.id);
    const index = neighbors.indexOf(module);
    const previous = neighbors[index - 1];
    const next = neighbors[index + 1];
    const moduleLink = ({ id, name }) => html`<span><span class="lesson-id">${id}</span> ${esc(name)}</span>`;
    return html`<article>
      <p class="guide-breadcrumb"><a href="${href(`bang-hoc/?track=${track.id}`)}">Bảng học phần</a> /
        <a href="${href(`chuyen-nganh/${track.id}/`)}">${esc(track.name)}</a> / ${id}</p>
      <div class="guide-header roadmap-pet-host"><div class="roadmap-pet-dock"></div>${renderModule(id, true)}</div>
      ${
        previous || next
          ? html`<nav class="module-neighbors" aria-label="Điều hướng học phần">
        ${
          previous
            ? html`<a class="button secondary" rel="prev" href="${href(moduleHref(previous.id))}">
          <strong>Học phần trước</strong>${moduleLink(previous)}</a>`
            : ""
        }
        ${
          next
            ? html`<a class="button secondary" rel="next" href="${href(moduleHref(next.id))}">
          <strong>Học phần tiếp theo</strong>${moduleLink(next)}</a>`
            : ""
        }
      </nav>`
          : ""
      }
    </article>`;
  }

  function renderRouteOverview({ includeNext = true } = {}) {
    const items = stages.map(
      (stage) =>
        `<li><a href="${href(`bat-dau/${stage.id}/`)}">${esc(stage.title)}</a><span>${esc(stage.result)}</span></li>`,
    );
    const next = includeNext
      ? html`<li><a href="${href("huong-hoc/")}">Chọn hướng chuyên sâu và làm dự án</a></li>`
      : "";
    return items.join("") + next;
  }

  function foundationBreadcrumb(stage) {
    return html`<nav class="guide-breadcrumb" aria-label="Đường dẫn điều hướng">
      <a href="./">Lộ trình</a> <span aria-hidden="true">/</span>
      ${
        stage
          ? html`<a href="${href("bat-dau/")}">Bắt đầu học</a> <span aria-hidden="true">/</span>
        <span aria-current="page">${esc(stage.title)}</span>`
          : html`<span aria-current="page">Bắt đầu học</span>`
      }
    </nav>`;
  }

  function renderFoundationOverview() {
    return html`<article>
      ${foundationBreadcrumb()}
      <header class="guide-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <h1 id="foundation-title">Bắt đầu học</h1>
        <p>Đi qua các chặng nền tảng theo thứ tự để chuẩn bị cho hướng học chuyên sâu.</p>
      </header>
      <div class="guide-layout">
        <section class="guide-body reading-sequence" aria-labelledby="foundation-stages">
          <h2 id="foundation-stages">Các chặng nền tảng chung</h2>
          <ol>${renderRouteOverview({ includeNext: false })}</ol>
          <a class="button secondary" href="${href("huong-hoc/")}">Chọn hướng học</a>
        </section>
      </div>
    </article>`;
  }

  function renderFoundation(id) {
    const index = stages.findIndex((stage) => stage.id === id);
    const stage = stages[index];
    const next = stages[index + 1];
    const links = stages
      .map(
        ({ id, title }, position) =>
          `<li><a href="${href(`bat-dau/${id}/`)}"${position === index ? ' aria-current="step"' : ""}>${esc(title)}</a></li>`,
      )
      .join("");
    return html`<article>
      ${foundationBreadcrumb(stage)}
      <header class="guide-header roadmap-pet-host">
        <div class="roadmap-pet-dock"></div>
        <h1 id="foundation-title">${esc(stage.title)}</h1>
        <p>${t`Chặng ${index + 1} trong ${stages.length}`}</p>
      </header>
      <div class="guide-layout foundation-course">
        <div class="guide-body">
          <h2>Sản phẩm thực hành</h2>
          <p>${esc(stage.result)}</p>
          <h2>Tài liệu nên đọc trước</h2>
          <ul class="foundation-reading">${reading.stages[stage.id]
            .map(([sourceId, moduleId, note]) => {
              const source = sourceById.get(sourceId);
              const module = moduleById.get(moduleId);
              return html`<li>${sourceAnchor(source)}<p>${esc(note)}</p>
              <a href="${href(moduleHref(moduleId))}">${moduleId} · ${esc(module.name)}</a></li>`;
            })
            .join("")}</ul>
          <h2>Thứ tự học</h2>
          <ol class="foundation-modules">${stage.modules
            .map(
              (module) => html`
            <li class="guide-step">
              <h3><a href="${href(moduleHref(module.id))}"><span class="lesson-id">${module.id}</span> ${esc(module.name)}</a></h3>
              <p>${esc(module.practice)}</p>
            </li>`,
            )
            .join("")}
          </ol>
          ${
            next
              ? html`<a class="button primary" href="${href(`bat-dau/${next.id}/`)}">Chặng tiếp theo: ${esc(next.title)}</a>`
              : html`<a class="button primary" href="${href("huong-hoc/")}">Chọn hướng học</a>`
          }
        </div>
        <aside class="guide-aside">
          <nav aria-label="Các chặng nền tảng chung">
            <h2>Các chặng nền tảng chung</h2><ol class="foundation-links">${links}</ol>
          </nav>
          <a class="button secondary" href="${href("ke-hoach/")}">Lập lộ trình của bạn</a>
        </aside>
      </div>
    </article>`;
  }

  return {
    renderGuideIndex,
    renderGuide,
    renderTopic,
    renderProjectPage,
    renderTrends,
    renderTrendPage,
    renderModule,
    renderModulePage,
    projectOutcomes,
    projectSources,
    renderRouteOverview,
    renderFoundationOverview,
    renderFoundation,
  };
}
