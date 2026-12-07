import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";
import { nativeDefines, nativeWorklets, siteResolve } from "./resolve.ts";
import { NO_DOWNLOADS } from "./scripts/npm-downloads.ts";

const siteDir = import.meta.dirname;

export default defineConfig({
  root: siteDir,
  define: { ...nativeDefines(true), __NPM_DOWNLOADS__: JSON.stringify(NO_DOWNLOADS) },
  plugins: [nativeWorklets(), react()],
  resolve: siteResolve,
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}", "scripts/**/*.test.ts"],
    // React Native libraries ship extensionless ESM imports and import `react-native`: run them through
    // Vite so the aliases and extensions above apply, as they do in the build.
    server: { deps: { inline: [/react-native-(web|svg|reanimated|worklets|is-edge-to-edge)/] } },
  },
});
