import { screen } from "@testing-library/react-native";

/** `#rrggbb` as the processed colour a native view receives for `fill` and `stroke`. */
export function svgColor(hex: string): { payload: number; type: 0 } {
  return { payload: (0xff000000 | parseInt(hex.slice(1), 16)) >>> 0, type: 0 };
}

/** Props the native SVG host element received, by testID (colours arrive processed: compare with `svgColor`). */
export function svgProps(testID: string): Record<string, any> {
  return screen.getByTestId(testID, { includeHiddenElements: true }).props as Record<string, any>;
}
