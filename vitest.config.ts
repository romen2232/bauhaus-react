import { defineConfig } from "vitest/config";

// Root config: only the repo-level tooling tests. Each package and the site have their own.
export default defineConfig({ test: { include: ["scripts/**/*.test.ts"] } });
