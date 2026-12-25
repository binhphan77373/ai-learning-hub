# Personal study files on Neon

Open [Resources → My files](http://127.0.0.1:5180/en/resources/) or [Tài liệu → Tài liệu của tôi](http://127.0.0.1:5180/tai-lieu/). Sign up with email and a password of at least eight characters. Each account can keep 20 files of up to 4 MiB each. Supported formats are PDF, UTF-8 Markdown and plain text. Select a filename to download it. Deleting a file also removes it from other open sessions.

The [community library](resource-uploads.md) still uses its own public SQLite service. The personal library never publishes a file to that service.

## Run the app

With the Neon CLI linked to this project's branch, run the following from the repository root. Use `neon login` and `neon link` first on a new machine. Confirm the project and branch before applying schema or Function changes.

```bash
npm ci --ignore-scripts
neon env pull
npm run build
npm start
```

The development server also works with `npm run dev`. The CLI writes the branch configuration to the Git-ignored `.env.local` on this project. Keep it local. If the CLI selected an existing `.env` instead, set those variables in your shell or use `.env.local` for this repository.

## Update the backend

The project already has Auth, Realtime, a private bucket and the `files` Function. Use a separate Neon branch to test migrations. For a linked branch with Realtime enabled, pull that branch's credentials before deploying.

```bash
neon env pull
npm run neon:migrate
neon config plan --env .env.local
neon deploy --env .env.local
```

The migration uses `DATABASE_URL_UNPOOLED`. The Function reuses a `pg` pool on `DATABASE_URL`, verifies Neon Auth JWTs with the branch JWKS, and binds the verified user ID to each query and object key. The `study-files` bucket uses the injected AWS credentials. Only the Function signs Realtime queries with `NEON_REALTIME_SECRET`. Deploy with the updated env file after rotating that secret.

The table has a primary key and no public grants. Realtime requires a table without row-level security. Keep direct table access restricted to the backend. Authorization depends on filtering by the authenticated owner in the sealed query and in the Function.

## Deploy the static frontend

Vercel runs `npm run build` and serves `pages-build/`. In the project settings, set these four **public** build variables from the same branch, then rebuild.

- `NEON_AUTH_BASE_URL`
- `NEON_REALTIME_URL`
- `NEON_BRANCH_ID`
- `NEON_FUNCTION_HOST_SUFFIX`

The browser downloads the Auth and Realtime bundle when someone opens **My files**. A build without Neon configuration omits the button. Keep database URLs, storage credentials and the Realtime secret out of the static hosting environment. [Allowed origins](../server/neon/origins.mjs) include the canonical www domain and the local development and preview ports. Update this list and redeploy the Function before serving the feature from another origin.

## Verify the integration

With Chrome installed and `npm start` running, execute `npm run check:neon` in another terminal. The test uses live services on the currently linked branch and checks its email settings before signing up. It requires password sign-up without verification emails. It creates two temporary users, uploads and downloads a Markdown file, tests isolation, waits for the first subscription to expire, verifies deletion across sessions, then cleans up its data. The ordinary CI tests require no Neon credentials.
