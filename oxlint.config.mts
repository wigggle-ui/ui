import { defineConfig } from "oxlint";
import core from "ultracite/oxlint/core";
import next from "ultracite/oxlint/next";
import react from "ultracite/oxlint/react";
import shadcn from "ultracite/oxlint/shadcn";

export default defineConfig({
  extends: [core, react, next, shadcn],
  ignorePatterns: core.ignorePatterns,
  jsPlugins: [...shadcn.jsPlugins, "./scripts/naming-plugin.mjs"],
  rules: { "naming/convention": "error" },
});
