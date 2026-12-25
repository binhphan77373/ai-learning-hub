# Developer guide

[AI Learning Hub](../README.md) builds English and Vietnamese pages from the same curriculum. The build writes static HTML for each route. Browser modules add search, filtering, study plans, diagrams, quizzes, and exports. A separate [resource API](resource-uploads.md) supports community uploads.

## Run the site

Install Node.js 22.13+ and npm, then run `npm ci --ignore-scripts` from the repository root.

| Command | English homepage | Behavior |
| --- | --- | --- |
| `npm run dev` | [127.0.0.1:5173/en/](http://127.0.0.1:5173/en/) | Watches source changes and disables caching. |
| `npm start` | [127.0.0.1:5180/en/](http://127.0.0.1:5180/en/) | Reuses compiled templates, compresses text with gzip, and supports ETags. Restart after editing source files. |

Both commands run [the site server](../server/site.mjs) and the SQLite upload API. Pass a different port with `npm run dev -- 5174` or `PORT=5181 npm start`. Keep local data outside [`public/`](../public/). Each static build copies that directory into the deployment.

## Find the right file

| Task | Start here |
| --- | --- |
| Edit the curriculum | [Modules and resources](../src/content/roadmap.js), [specialization guides](../src/content/guides.js), [knowledge maps](../src/content/knowledge.js), [project plans](../src/content/project-plans.js) |
| Update English text | [Curriculum translations](../src/content/content-en.js), [interface strings](../src/scripts/core/ui-en.js), [locale helpers](../src/scripts/core/locale.js) |
| Change a route or shareable URL | [Route definitions](../src/scripts/core/routes.js), [query and bookmark handling](../src/scripts/core/url-state.js), [page catalog](../scripts/site/catalog.mjs) |
| Edit the browser interface | [Entry point](../src/scripts/app.js), [navigation and visuals](../src/scripts/ui/), [search](../src/scripts/search/), [styles](../src/styles/) |
| Change a feature | [Planning and exports](../src/scripts/planning/), [diagrams](../src/scripts/maps/), [guides](../src/scripts/guides/), [projects and resources](../src/scripts/library/), [engineering course](../src/scripts/engineering/) |
| Change the build | [Build entry point](../scripts/build.mjs), [site generator](../scripts/site/), [validation scripts](../scripts/check/), [test suite](../tests/) |

### Add a page or feature

1. Register the route and its English equivalent in [`routes.js`](../src/scripts/core/routes.js). For an interactive view, add its module path and initializer to `viewModules`. Resolve the path from `app.js`. The build uses the same declaration for module preloads.
2. Add one element with a unique `data-page` value in [`src/index.html`](../src/index.html). A view can use a comment such as `<!-- slot:map-content -->` for markup and a placeholder such as `{{map-mode}}` for an attribute. Supply the values in [`content.mjs`](../scripts/site/content.mjs) and [`template.mjs`](../scripts/site/template.mjs).
3. Use relative imports within [`src/scripts/`](../src/scripts/). The server and both builds preserve its directory structure. Register new stylesheets in cascade order in [`assets.mjs`](../scripts/site/assets.mjs). Shared rules live in `base.css`, `layout.css`, `responsive.css`, and `glass.css`.
4. Test the English and Vietnamese URLs under a subdirectory. Include direct navigation, reload, language switching, and browser history in [the navigation tests](../tests/navigation.test.mjs).

The site serves the [Tinos font subsets](../src/styles/fonts.css) locally. A [Web Worker](../src/scripts/ui/wave-mesh-worker.js) draws the moving background. Browsers without `OffscreenCanvas` and people who prefer reduced motion get the [static background](../public/assets/images/wave-mesh.svg).

### Add resources or project catalogs

- Add resources to a `sources` block in [`roadmap.js`](../src/content/roadmap.js). An `@YYYY-MM-DD` line sets the date added for subsequent entries until the next date or the end of the block.
- Put downloadable files under [`public/assets/docs/`](../public/assets/docs/). For example, the public path for `public/assets/docs/gradient-descent.py` is `assets/docs/gradient-descent.py`.
- Add a project catalog as `src/content/code-<name>.js`. Follow [the Voicebox catalog](../src/content/code-voicebox.js) for the registration format. [`sources.mjs`](../scripts/content/sources.mjs) discovers these files for translation, validation, and builds.
- The [Diagram Design exercises](../src/content/code-diagram-design.js) pair each example with a workflow. Edit the text there and in [the English translations](../src/content/content-en.js). The [diagram generator](../scripts/site/diagram-files.mjs) builds the SVG, standalone HTML and optional Mermaid file for each language. Both the development server and the static builds serve the generated files under `assets/docs/`.
- Run `npm run check` to validate the curriculum, translations, templates, and site server.

## Check shared links

Use these examples against the local development server or a static build. English routes start with `/en/`. The Vietnamese homepage is at `/`.

| English route | Expected result |
| --- | --- |
| `/en/modules/?goal=mleng&scope=full` | All 31 modules in the ML Engineer plan, including shared foundations. |
| `/en/modules/?goal=mleng&scope=lean` | The 20 modules required for the goal. The older `?path=mleng` link gives the same selection. |
| `/en/modules/?track=ml` | The 24 modules in the Machine Learning specialization. |
| `/en/specializations/dl/?topic=training-performance` | The knowledge map opens with Training Performance selected. |
| `/en/specializations/dl/knowledge/training-performance/` | The standalone topic page opens, including when JavaScript is disabled. |
| `/en/diagrams/prerequisites/ML01/chain/` | The full prerequisite chain stays open across language changes. |
| `/en/resources/?sort=newest` | Filtered results appear newest first. Use `sort=oldest` to reverse the order. |

The planner starts with all shared foundations and remembers the last scope in browser storage. An explicit URL takes priority. The module table and exported files follow the planner’s order.

The knowledge map keeps its search text in the current history entry. Reloading the tab restores it. Sharing the URL carries only the selected topic and any existing query parameters. For example, the old Vietnamese bookmark `/chuyen-nganh/dl/#dl-hieu-nang-huan-luyen` opens `/chuyen-nganh/dl/?topic=hieu-nang-huan-luyen` with JavaScript enabled. The `#main` skip link lets keyboard users bypass navigation even when scripts fail.

## Maintain the engineering course

The checked-in lesson files come from [AI Engineering from Scratch at revision 3372635](https://github.com/rohitg00/ai-engineering-from-scratch/tree/33726353c8f555baa3bc2800ae3e5a920983af5a). The server and builds use this snapshot. The browser fetches individual lesson, quiz, and project files as needed. With JavaScript disabled, lesson titles link to the original GitHub pages.

The English files live in [`engineering/`](../public/assets/docs/engineering/) and the Vietnamese files in [`engineering-vi/`](../public/assets/docs/engineering-vi/). The Vietnamese edition uses a local EnViT5 translation with partial editorial review. Code, commands, equations, and URLs retain their original form. Some external references and interactive illustrations require an internet connection.

### Refresh the source snapshot

From the hub repository, point the importer at a local Git checkout of the course. The importer reads that checkout’s `HEAD` and replaces the generated English files, [course index](../src/content/engineering-data.js), and [upstream license](../public/assets/docs/ai-engineering-LICENSE.txt).

```bash
npm run import:engineering -- /path/to/ai-engineering-from-scratch
```

1. Review the import report. The importer checks both tables of contents, lesson files, roadmap durations, and projects marked `ready`. It takes durations from each lesson’s `docs/en.md` when the estimates differ. The current snapshot has 80 such differences.
2. Update the matching Vietnamese files. Preserve lesson IDs, option order, and answer indexes. Keep `locale` set to `vi` in the Vietnamese `library.json`, match the English `revision`, and retain the English project title in `originalTitle`.
3. Review the [edited Vietnamese titles](../src/content/engineering-titles-vi.js), [phase exercises](../src/content/engineering-phases.js), and [project groups](../src/content/code-ai-engineering.js). The title overrides live outside the generated index so the importer leaves them intact. Search also recognizes the original titles.
4. Run `npm run check`. If the course totals change, verify the new counts against the source before adjusting [course checks](../scripts/check/engineering.mjs), [site checks](../scripts/check/site.mjs), and the [README](../README.md).

The current snapshot has 79 projects with 326 steps. When reviewing quizzes, select **With quizzes**, choose answers, then select **Check answers**. Switching languages in the same tab preserves ungraded choices when session storage is available. **Retry quiz** clears that quiz’s result.

### Rebuild the offline labs

The [packaging script](../scripts/content/pack-engineering.py) reads a pinned commit so the examples match the [English](ai-engineering.en.md) and [Vietnamese](ai-engineering.md) instructions. The source checkout must contain that commit.

```bash
npm run pack:engineering -- /path/to/ai-engineering-from-scratch
```

This regenerates the [English archive](../public/assets/docs/ai-engineering-labs.en.zip) and [Vietnamese archive](../public/assets/docs/ai-engineering-labs.zip). Each includes six examples and tests for MCP and the agent loop.

## Test and deploy

Run these commands from the project root after installing dependencies.

| Command | What it checks or produces |
| --- | --- |
| `npm run lint` | ESLint checks on browser, server, build, and test code. |
| `npm run format:check` | Prettier checks using [the project exclusions](../.prettierignore). Use `npm run format` to apply changes. |
| `npm test` | Curriculum and course validation, templates, the server, and the upload API with temporary storage. |
| `npm run build` | Static output for Vercel and GitHub Pages in `pages-build/`, with minified JavaScript and CSS. |
| `npm run check:build` | Internal links, redirects, canonical URLs, metadata, and the sitemap in `pages-build/`. |
| `npm run check:browser` | Playwright navigation tests against the Pages build on mobile and desktop viewports. Set `CHROME_PATH` if Chrome is outside the default location. |
| `npm run build:sites` | Static [ChatGPT Sites](../.openai/hosting.json) output in `build/` and the corresponding site checks. |

Each build recreates its output directory. Git ignores both directories. The [Build workflow](../.github/workflows/build.yml) runs on push and supports manual runs. It produces a downloadable artifact for branches other than the default. Publishing to GitHub Pages is paused unless the repository variable `DEPLOY_PAGES` is `true`. The [ChatGPT Sites deployment](https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site/en/) may require sign-in.

Vercel serves [the production site](https://www.ai-learning-hub.online/). The [Vercel configuration](../vercel.json) runs the build and link checks, then serves `pages-build/` with trailing slashes so relative links work on nested pages. In Vercel's [domain settings](https://vercel.com/docs/domains/working-with-domains/add-a-domain), connect `www.ai-learning-hub.online` to Production and redirect `ai-learning-hub.online` to it with HTTP 308. Manage the apex A record and `www` CNAME at Hostinger using the values displayed for this project.

For another deployment, set `SITE_URL` for both build and verification so canonical URLs, language alternates, social previews, and the sitemap use the same base.

```bash
SITE_URL=https://example.com/ai/ npm run build
SITE_URL=https://example.com/ai/ npm run check:build
```

See [deployment defaults](../scripts/site/config.mjs) and [shared upload configuration](resource-uploads.md) for the remaining settings.

### Submit the sitemap to Google

Each build regenerates [sitemap.xml](https://www.ai-learning-hub.online/sitemap.xml) from the canonical Vietnamese and English routes. The [generator](../scripts/site/sitemap.mjs) uses the dates shown on AI Trends articles and the newest article date on each Trends index. Pages without a reliable update date omit `lastmod`. Run `npm run dev` to preview the [local sitemap](http://127.0.0.1:5173/sitemap.xml).

The build advertises the sitemap in [robots.txt](https://www.ai-learning-hub.online/robots.txt) at the domain root. Use Search Console to monitor crawling and indexing on the custom domain.

1. In [Google Search Console](https://search.google.com/search-console/welcome), select or add the URL-prefix property `https://www.ai-learning-hub.online/`. This covers both languages.
2. If Google asks for [ownership verification](https://support.google.com/webmasters/answer/9008080), choose **HTML file**. Save the downloaded file unchanged in [`public/`](../public/) and deploy it. Check that the exact URL Google supplied opens the file, then click **Verify**. Keep the file in the repository for future checks.
3. Open the [Sitemaps report](https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Fwww.ai-learning-hub.online%2F). Enter `sitemap.xml` after the property prefix and click **Submit**. Check the report for the last read date and any errors.
