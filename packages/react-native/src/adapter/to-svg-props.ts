import type { SvgMark } from "@bauhaus/core";
import { tracking } from "@bauhaus/tokens";
import { familyOf, hexOf } from "./style-map";

export type SvgProps = {
  fill?: string;
  fillOpacity?: number;
  stroke?: string;
  strokeWidth?: number;
  strokeDasharray?: string;
  fontFamily?: string;
  fontSize?: number;
  letterSpacing?: number;
};

const FACE = { normal: "normal", semibold: "bold", black: "black" } as const;

/** Turns an SVG mark into `react-native-svg` props. */
export function toSvgProps(mark: SvgMark): SvgProps {
  const out: SvgProps = {};
  if (mark.fill) out.fill = mark.fill === "none" ? "none" : mark.fill === "current" ? "currentColor" : hexOf(mark.fill);
  if (mark.fillAlpha) out.fillOpacity = mark.fillAlpha / 100;
  if (mark.stroke) out.stroke = hexOf(mark.stroke);
  if (mark.strokeWidth) out.strokeWidth = mark.strokeWidth;
  if (mark.dash) out.strokeDasharray = mark.dash;
  if (mark.font) out.fontFamily = familyOf(mark.font, FACE[mark.fontWeight ?? "normal"]);
  if (mark.fontSize) out.fontSize = mark.fontSize;
  if (mark.tracking && mark.fontSize) out.letterSpacing = tracking[mark.tracking] * mark.fontSize;
  return out;
}
