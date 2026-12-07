import { HEX } from "bauhaus-react";
import type { ComponentType, ReactNode } from "react";
import type { SingleLook } from "../../look/LookContext";
import type { Platform } from "../../platform/PlatformContext";
import type { DocEntry, EntryCopy, LookDemo, PlaygroundValues, Snippets } from "./types";

// Skins of one component differ in props (colour vs tone), so the registry treats them loosely.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type AnyComponent = ComponentType<any>;

export const cap = (s: string) => s[0]!.toUpperCase() + s.slice(1);

/**
 * Builds the three look demos of one component. `base` is the export name without the look suffix
 * (e.g. "Button" gives ButtonPlayful, ButtonSwiss, ButtonSoft). `nativeSnippet` is for components
 * whose web snippet does not carry over to React Native.
 */
export function skins(
  base: string,
  components: Record<SingleLook, AnyComponent>,
  render: (C: AnyComponent, values: PlaygroundValues, look: SingleLook) => ReactNode,
  snippet: (exportName: string, look: SingleLook) => string,
  nativeSnippet?: (exportName: string, look: SingleLook) => string,
): Record<SingleLook, LookDemo> {
  const build = (look: SingleLook): LookDemo => {
    const exportName = `${base}${cap(look)}`;
    return {
      exportName,
      demo: (values) => render(components[look], values, look),
      snippet: snippet(exportName, look),
      ...(nativeSnippet && { nativeSnippet: nativeSnippet(exportName, look) }),
    };
  };
  return { playful: build("playful"), swiss: build("swiss"), soft: build("soft") };
}

export const text = (values: PlaygroundValues, key: string): string => String(values[key] ?? "");
export const flag = (values: PlaygroundValues, key: string): boolean => Boolean(values[key]);

export const imports = (...names: string[]): string => `import { ${names.join(", ")} } from "bauhaus-react";`;
export const nativeImports = (...names: string[]): string => `import { ${names.join(", ")} } from "bauhaus-react-native";`;
/** React Native core components for native snippets that need a plain view or text. */
export const rnImports = (...names: string[]): string => `import { ${names.join(", ")} } from "react-native";`;

/** The page copy for a platform: the native overrides replace whole fields on bauhaus-react-native. */
export function copyFor(entry: DocEntry, platform: Platform): EntryCopy {
  const { purpose, about, dos, donts, a11y } = entry;
  return { purpose, about, dos, donts, a11y, ...(platform === "native" ? entry.native : {}) };
}

/**
 * The code sample for a package. Native falls back to the web snippet with the import switched to
 * bauhaus-react-native, which is right whenever the web code uses no DOM elements or DOM props.
 */
export function snippetFor(demo: Snippets, platform: Platform): string {
  if (platform === "web") return demo.snippet;
  return demo.nativeSnippet ?? demo.snippet.replaceAll('from "bauhaus-react";', 'from "bauhaus-react-native";');
}

const svg = (inner: string) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">${inner}</svg>`)}`;

const COMPOSITION = `<circle cx="46" cy="46" r="34" fill="${HEX.blue.toLowerCase()}"/><rect x="62" y="62" width="46" height="46" fill="${HEX.red.toLowerCase()}"/><polygon points="14,108 44,64 74,108" fill="${HEX.yellow.toLowerCase()}"/>`;

/** A small Bauhaus composition used as demo imagery, so no image files are needed. */
export const DEMO_IMAGE = svg(`<rect width="120" height="120" fill="${HEX.paper.toLowerCase()}"/>${COMPOSITION}`);

/** The same composition without its backdrop, for components that show a colour behind the image. */
export const DEMO_CUTOUT = svg(COMPOSITION);
