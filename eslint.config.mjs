// @ts-check
import js from "@eslint/js";
import astro from "eslint-plugin-astro";
import { defineConfig, globalIgnores } from "eslint/config";
import tseslint from "typescript-eslint";

export default defineConfig(
  globalIgnores(["dist/", ".astro/", ".wrangler/", "coverage/"]),
  js.configs.recommended,
  tseslint.configs.recommended,
  astro.configs.recommended,
);
