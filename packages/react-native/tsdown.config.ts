import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["src/index.ts"],
  format: "esm",
  platform: "neutral",
  sourcemap: true,
  clean: true,
  // Private workspace packages ship inside this package: a consumer never installs @bauhaus/*.
  deps: {
    alwaysBundle: [/^@bauhaus\//],
    neverBundle: [
      "react",
      "react/jsx-runtime",
      /^react-native/,
      /^react-stately/,
      /^@react-stately\//,
      /^@internationalized\//,
    ],
  },
  dts: { resolve: [/^@bauhaus\//], tsconfig: "tsconfig.build.json" },
});
