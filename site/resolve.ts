import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import babel from "@rolldown/plugin-babel";

const siteDir = import.meta.dirname;
/** Resolves the native package's own dependencies (react-native-svg, Reanimated, Worklets). */
const fromNative = createRequire(resolve(siteDir, "../packages/react-native/package.json"));

/**
 * Module resolution shared by the site build and its tests. Both libraries resolve to their sources;
 * `react-native` resolves to react-native-web (through a small shim), so the showcase can render
 * bauhaus-react-native in the browser.
 */
export const siteResolve = {
  alias: [
    { find: "bauhaus-react", replacement: resolve(siteDir, "../packages/react/src/index.ts") },
    { find: "bauhaus-react-native", replacement: resolve(siteDir, "../packages/react-native/src/index.ts") },
    { find: "@bauhaus/tokens", replacement: resolve(siteDir, "../packages/tokens/src/index.ts") },
    // Exact match only: `react-native-web` and `react-native-svg` must resolve normally.
    { find: /^react-native$/, replacement: resolve(siteDir, "src/native/react-native.ts") },
    // Its ESM build, in tests too: the CommonJS `main` that Vitest would pick requires the real react-native.
    { find: /^react-native-svg$/, replacement: resolve(dirname(fromNative.resolve("react-native-svg/package.json")), "lib/module/index.js") },
    // react-native-svg's web build reads image assets from the Metro registry; use react-native-web's.
    { find: "@react-native/assets-registry/registry", replacement: "react-native-web/dist/modules/AssetRegistry" },
  ],
  // The native package's own node_modules hold a second React; the site must render with one.
  dedupe: ["react", "react-dom"],
  // react-native-svg ships web builds as `.web.js` next to the native ones.
  extensions: [".web.tsx", ".web.ts", ".web.mjs", ".web.js", ".mjs", ".js", ".mts", ".ts", ".jsx", ".tsx", ".json"],
};

/** Globals React Native libraries (Reanimated, Worklets) expect from Metro. */
export const nativeDefines = (dev: boolean) => ({ __DEV__: JSON.stringify(dev), global: "globalThis" });

/**
 * Reanimated needs its worklets Babel plugin on the code that calls it, on the web as on a device:
 * without it `useAnimatedStyle` cannot see what its style depends on. Applied to the native sources only.
 */
export function nativeWorklets() {
  return babel({
    include: /packages[\\/]react-native[\\/]src[\\/].*\.tsx?$/,
    plugins: [fromNative.resolve("react-native-worklets/plugin")],
  });
}
