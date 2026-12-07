import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/**/*.{ts,tsx}", "!src/**/*.{test,stories}.{ts,tsx}", "!src/**/*.d.ts", "!src/test/**"],
  format: "esm",
  unbundle: true,
  platform: "neutral",
  sourcemap: true,
  clean: true,
  // Private workspace packages ship inside this package: a consumer never installs @bauhaus/*.
  deps: {
    alwaysBundle: [/^@bauhaus\//],
    neverBundle: [
      "react",
      "react-dom",
      "react/jsx-runtime",
      "clsx",
      "tailwind-merge",
      /^react-aria/,
      /^@react-aria\//,
      /^react-stately/,
      /^@react-stately\//,
      /^@internationalized\//,
    ],
  },
  dts: { resolve: [/^@bauhaus\//], tsconfig: "tsconfig.build.json" },
});
