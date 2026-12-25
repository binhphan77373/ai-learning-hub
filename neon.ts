import { defineConfig } from "@neon/config/v1";
import { origins } from "./server/neon/origins.mjs";

export default defineConfig({
  preview: { realtime: { allowedOrigins: origins } },
  auth: { trustedOrigins: origins },
  buckets: { "study-files": { access: "private" } },
  functions: {
    files: {
      name: "Study files",
      source: "./server/neon/files.mjs",
      env: { NEON_REALTIME_SECRET: { value: process.env.NEON_REALTIME_SECRET, required: true } },
    },
  },
  branch: (branch) => (branch.exists || branch.isDefault ? {} : { ttl: "7d" }),
});
