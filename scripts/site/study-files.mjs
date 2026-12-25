import { existsSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { parseEnv } from "node:util";
import { functionBaseUrl } from "@neon/env";
import { buildSync } from "esbuild";
import { projectRoot, sourceDir } from "../paths.mjs";
import { version } from "./assets.mjs";

// Only these public endpoints may enter the static browser bundle.
function prepareStudyFiles() {
  const local = new URL(".env.local", projectRoot);
  const env = existsSync(local) ? parseEnv(readFileSync(local, "utf8")) : {};
  const value = (name) => process.env[name] ?? env[name];
  const auth = value("NEON_AUTH_BASE_URL");
  const realtime = value("NEON_REALTIME_URL");
  if (!auth && !realtime) return;
  if (!auth?.startsWith("https://") || !realtime?.startsWith("wss://")) {
    throw new Error("Check NEON_AUTH_BASE_URL and NEON_REALTIME_URL.");
  }
  const api = functionBaseUrl("files", {
    NEON_BRANCH_ID: value("NEON_BRANCH_ID"),
    NEON_FUNCTION_HOST_SUFFIX: value("NEON_FUNCTION_HOST_SUFFIX"),
  });
  const { outputFiles } = buildSync({
    entryPoints: [fileURLToPath(new URL("study-files.js", sourceDir))],
    bundle: true,
    format: "esm",
    define: { "import.meta.neon": JSON.stringify({ auth, realtime, api }) },
    minify: true,
    write: false,
  });
  const code = outputFiles[0].text;
  return { path: `assets/content/study-files-${version(code)}.js`, code };
}

export const studyFiles = prepareStudyFiles();
