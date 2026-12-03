import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

// Test-only config: the library is built by tsdown (see tsdown.config.ts).
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./vitest.setup.ts"],
    include: ["src/**/*.test.{ts,tsx}"],
  },
});
