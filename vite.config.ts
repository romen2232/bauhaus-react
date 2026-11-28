import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import react from "@vitejs/plugin-react";
import type { Plugin } from "vite";
import { defineConfig } from "vitest/config";

const copyThemeCss = (): Plugin => ({
  name: "copy-theme-css",
  closeBundle() {
    mkdirSync(resolve(import.meta.dirname, "dist"), { recursive: true });
    copyFileSync(resolve(import.meta.dirname, "src/theme.css"), resolve(import.meta.dirname, "dist/theme.css"));
  },
});

/**
 * `src/index.ts` reads VERSION from package.json. In the library build, replace that import with a
 * module holding only the version, so dist does not ship the scripts and devDependencies.
 */
const versionOnly = (): Plugin => {
  const virtualId = "\0bauhaus-react-version";
  const pkgPath = resolve(import.meta.dirname, "package.json");
  return {
    name: "version-only",
    apply: "build",
    enforce: "pre",
    resolveId(source, importer) {
      if (importer && resolve(dirname(importer), source) === pkgPath) return virtualId;
      return null;
    },
    load(id) {
      if (id !== virtualId) return null;
      const { version } = JSON.parse(readFileSync(pkgPath, "utf8")) as { version: string };
      return `export default { version: ${JSON.stringify(version)} };`;
    },
  };
};

export default defineConfig({
  plugins: [react(), copyThemeCss(), versionOnly()],
  build: {
    lib: { entry: resolve(import.meta.dirname, "src/index.ts"), formats: ["es"] },
    sourcemap: true,
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "react/jsx-runtime",
        "clsx",
        "tailwind-merge",
        /^react-aria-components/,
        /^@internationalized\//,
        /^@react-aria\//,
      ],
      output: { preserveModules: true, preserveModulesRoot: "src", entryFileNames: "[name].js" },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
