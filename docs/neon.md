# Public library on Neon

Anyone can open [Tài liệu](https://www.ai-learning-hub.online/tai-lieu/) or [Resources](https://www.ai-learning-hub.online/en/resources/), choose **Thêm tài liệu** or **Add a resource**, and publish a file or a link without an account. It appears at the top of the library for everyone who opens the page. A page that is already open picks it up when the reader returns to the tab.

The browser calls the [`resources` Function](../server/neon/resources.mjs). It records each file or link in the [`shared_files` table](../server/neon/shared-files.sql) and keeps the files in the private `shared-files` bucket. After every change it also writes the whole list to `index.json` in that bucket. Visitors read that copy, so opening the page never waits for the database to wake up. **Xem tài liệu** (**View resource**) and **Tải xuống** (**Download**) redirect to a signed bucket link that works for at least six days. Uploads come from strangers, so browsers open them only as a PDF or plain text. A link must be an `http` or `https` address of a named site, and its card shows where it leads. The local server has [its own SQLite library](resource-uploads.md), so test uploads on your machine never reach the site.

## Deploy the API

Link the Neon CLI to this project first (`neon login`, then `neon link`), and check which branch it targets. The plan shows the changes before you apply them. To try a change to the table or the Function first, run the same steps on a separate Neon branch.

```bash
npm ci --ignore-scripts
neon env pull
npm run neon:migrate
neon config plan --env .env.local
neon deploy --env .env.local --no-env-pull
```

`npm run neon:migrate` creates or updates the table, so run it before you deploy the Function. `neon env pull` writes credentials to `.env.local`, which Git ignores. Keep them out of the static host. The site needs only the public Function URL.

## Connect the site

The [Vercel build command](../vercel.json) passes the Function URL to the build as `RESOURCE_API_URL`. Deploy the Function before you push a new URL, because the page reports a connection error until the API answers. `neon functions get resources` prints the URL. Builds without this variable hide the upload button.

Browsers can only use the API from `https://www.ai-learning-hub.online`. To allow another address, including a Vercel preview, change `site` in the [Function](../server/neon/resources.mjs) and deploy it again.

## Limits

| Limit | Value |
| --- | --- |
| File types | PDF, and UTF-8 text or Markdown (`.txt`, `.md`) |
| File size | 10 MiB, less 16 KiB for the form fields. Neon refuses larger requests |
| Links | 1,000 characters |
| Library size | 2,000 entries or 1 GiB of files, whichever comes first |
| New entries | 60 per hour from all visitors together |

These limits contain abuse but do not identify who uploads. A script can send requests without a browser, and the Function has no client address it can trust for a limit per person.

The Neon Free plan includes 5 GB of outgoing traffic per project each month, enough to open or download the largest files about 500 times. Neon suspends the project for the rest of the month after that. The curated library keeps working, and the page shows that the shared library is unavailable.

## Remove an entry

Copy the address of the entry's button from the page, or of its open tab, and pass it to this command. Quote it, because some addresses contain `&`. The command accepts several addresses, and works on the branch in `.env.local`.

```bash
npm run neon:remove -- "<link>"
```

The entry disappears from the list at once, and a removed file can no longer be opened. If you edit the table in the Neon SQL Editor instead, run `npm run neon:remove` without a link to rebuild the list.

## Verify the deployment

This test needs Chrome. It publishes four small files and a link, opens and downloads a file as another visitor, and removes them all. Build with the URL from `neon functions get resources` first.

```bash
RESOURCE_API_URL=<function URL> npm run build
npm run check:neon
```

`npm run check:uploads` tests the same API offline with stand-ins for the database and bucket.
