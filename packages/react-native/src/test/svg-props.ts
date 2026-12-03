import { screen } from "@testing-library/react-native";

/** `#rrggbb` as the processed colour a native view receives for `fill` and `stroke`. */
export function svgColor(hex: string): { payload: number; type: 0 } {
  return { payload: (0xff000000 | parseInt(hex.slice(1), 16)) >>> 0, type: 0 };
}

/** Props the native SVG host element received, by testID (colours arrive processed: compare with `svgColor`). */
export function svgProps(testID: string): Record<string, any> {
  return screen.getByTestId(testID, { includeHiddenElements: true }).props as Record<string, any>;
}

type Json = { type?: string; props?: { content?: string | null }; children?: Json[] | null } | string | null;

/** Every string the chart's SVG `Text` elements draw, in document order (they render as `RNSVGTSpan`, not RN `Text`). */
export function svgTexts(): string[] {
  const out: string[] = [];
  const walk = (n: Json | Json[]) => {
    if (Array.isArray(n)) return n.forEach(walk);
    if (!n || typeof n === "string") return;
    if (n.type === "RNSVGTSpan" && typeof n.props?.content === "string") out.push(n.props.content);
    n.children?.forEach(walk);
  };
  walk(screen.toJSON() as Json | Json[]);
  return out;
}
