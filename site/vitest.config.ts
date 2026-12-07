import { resolve } from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { NO_DOWNLOADS } from "./scripts/npm-downloads.ts";

const siteDir = import.meta.dirname;

export default defineConfig({
  root: siteDir,
  define: { __NPM_DOWNLOADS__: JSON.stringify(NO_DOWNLOADS) },
  plugins: [react()],
  resolve: {
    alias: {
      "bauhaus-react": resolve(siteDir, "../packages/react/src/index.ts"),
      "@bauhaus/tokens": resolve(siteDir, "../packages/tokens/src/index.ts"),
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
  },
});
