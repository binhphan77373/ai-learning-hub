import js from "@eslint/js";
import globals from "globals";
import { defineConfig, globalIgnores } from "eslint/config";

export default defineConfig(
  globalIgnores(["pages-build/", "build/", "public/", ".data/"]),
  js.configs.recommended,
  {
    files: ["src/**/*.js", "tests/navigation.test.mjs"],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ["src/content/**/*.js"],
    rules: { "no-unused-vars": ["error", { ignoreRestSiblings: true }] },
  },
  {
    files: ["scripts/**/*.mjs", "server/**/*.mjs", "tests/**/*.mjs", "eslint.config.js"],
    languageOptions: { globals: globals.nodeBuiltin },
  },
);
