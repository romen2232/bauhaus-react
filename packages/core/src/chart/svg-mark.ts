import type { ColorToken, FontToken } from "@bauhaus/tokens";

/**
 * The paint and text of one SVG element, as tokens. Web turns it into the literal `fill-*` / `stroke-*` /
 * `text-*` classes (`toSvgClassName`); native turns it into `react-native-svg` props (`toSvgProps`).
 */
export type SvgMark = {
  fill?: ColorToken | "none" | "current";
  fillAlpha?: 10 | 65 | 80;
  stroke?: ColorToken;
  strokeWidth?: 1 | 2 | 3 | 7;
  dash?: "6 4" | "1 4";
  font?: FontToken;
  fontSize?: 10 | 11 | 12 | 30;
  fontWeight?: "normal" | "semibold" | "black";
  tracking?: "label" | "display";
  uppercase?: true;
};
