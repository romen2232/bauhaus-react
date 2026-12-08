import { copyFileSync } from "node:fs";
import { resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vite";
import { nativeDefines, nativeWorklets, siteResolve } from "./resolve.ts";

const siteDir = import.meta.dirname;

/** GitHub Pages has no SPA fallback: serve index.html for unknown paths via 404.html. */
const copy404 = (): Plugin => ({
  name: "copy-404",
  writeBundle() {
    copyFileSync(resolve(siteDir, "dist/index.html"), resolve(siteDir, "dist/404.html"));
  },
});

export default defineConfig(({ command }) => ({
  define: nativeDefines(command === "serve"),
  root: siteDir,
  base: "/bauhaus-react/",
  plugins: [nativeWorklets(), react(), tailwindcss(), copy404()],
  resolve: siteResolve,
  build: { outDir: "dist", emptyOutDir: true },
}));
