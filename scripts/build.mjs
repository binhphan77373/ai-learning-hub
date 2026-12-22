import { build } from "./site/build.mjs";

// Chạy: node scripts/build.mjs [pages|sites]. Máy chủ cục bộ nằm trong server/site.mjs.
build(process.argv[2]);
