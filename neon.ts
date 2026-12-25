import { defineConfig } from "@neon/config/v1";

export default defineConfig({
  buckets: { "shared-files": { access: "private" } },
  functions: {
    resources: { name: "Shared resource library", source: "./server/neon/resources.mjs" },
  },
  branch: (branch) => (branch.exists || branch.isDefault ? {} : { ttl: "7d" }),
});
