# Shared resource library

[AI Learning Hub](../README.md) includes a curated library in every build. Anyone can add a file or a link with **Add a resource**, without an account, and both the English and Vietnamese pages show it. The production site stores uploads on [Neon](neon.md). This guide covers the Node.js service that `npm run dev` and `npm start` use instead. It keeps a separate library in SQLite, so anything you add locally never appears on the production site.

**Files and links become public immediately.** Anyone with access to the library can open them. There is no login, moderation queue, or malware scanner. Only publish material you have permission to share, and leave out private information.

## Try it locally

1. Follow the [local setup instructions](development.md) and run `npm run dev`.
2. Open [English Resources](http://127.0.0.1:5173/en/resources/) and [Vietnamese Resources](http://127.0.0.1:5173/tai-lieu/) in separate windows.
3. Choose **Add a resource**. Select a PDF, UTF-8 text file (`.txt`), or Markdown file (`.md`) up to 10 MB, or paste a link. Enter or review the title, and select **Publish**.
4. Select **Resource origin → Community**. The same entry appears in both languages with its original title and description. **View resource** opens a file in a new tab, and **Download** saves it. A link shows the site it leads to and opens with **Open resource**.

The server stores file contents and metadata together in `.data/resources.sqlite`. The repository ignores this directory. Run `npm run check:uploads` to test the API against temporary storage.

## Serve a trusted local network

`npm start` serves both the site and the API on `127.0.0.1:5180` by default. To share the library on a trusted network, replace the address below with the server’s LAN address.

```bash
HOST=192.168.1.20 PORT=5180 npm start
```

People on that network can open `http://192.168.1.20:5180/en/resources/` while the server is running.

## Host the API yourself

You can run this service on a Node.js host with persistent storage instead of using Neon. The following example lets the Vercel and ChatGPT Sites frontends use the same library.

```bash
RESOURCE_UPLOAD_DIR=/var/lib/ai-roadmap \
RESOURCE_UPLOAD_ORIGINS=https://www.ai-learning-hub.online,https://lo-trinh-ai-thuc-hanh.easydingo8.chatgpt.site \
PORT=5180 npm run uploads
```

1. Grant the service account write access to `RESOURCE_UPLOAD_DIR` and back up the database regularly. The service listens on `127.0.0.1` by default. Set `HOST` to change the bind address.
2. Route `/api/resources` and its subpaths to the service over HTTPS. Allow request bodies of at least 10 MiB for multipart uploads. Disable proxy buffering on `/api/resources/events` so browsers receive updates promptly. The client also polls if the event stream is unavailable.
3. Replace the `RESOURCE_API_URL` value in the [Vercel build command](../vercel.json) with the full API endpoint, for example `https://files.example.org/api/resources`, and redeploy.
4. For ChatGPT Sites, supply the same value when building and redeploy the resulting `build/` directory.

```bash
RESOURCE_API_URL=https://files.example.org/api/resources npm run build:sites
```

If you leave `RESOURCE_API_URL` unset, the static site shows the curated library and hides the upload controls.

## Limits and administration

| Limit | Default |
| --- | --- |
| File size | 10 MiB, less 16 KiB for the form fields |
| Storage | 2,000 entries or 1 GiB of file data, whichever comes first |
| Upload attempts | 10 per connection address in 10 minutes |
| Concurrent uploads | 3 across the service |

The [API](../server/resource-uploads.mjs) checks basic file structure, accepts only `http` and `https` links to named sites, and rejects duplicate content. The browser origin list controls which origins may submit uploads. It does not authenticate individual users. Clients behind a reverse proxy may share the same rate limit.

Before opening uploads to the public, plan for file scanning, per-user limits, and a takedown process. To remove an entry, back up the database, find its row in the `uploads` table by the file ID in its download URL or by the link in `metadata`, and delete that row.
