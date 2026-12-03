import type { SvgMark } from "@bauhaus/core";
import {
  FONT,
  SVG_DASH,
  SVG_FILL,
  SVG_FILL_ALPHA,
  SVG_FONT_SIZE,
  SVG_FONT_WEIGHT,
  SVG_STROKE,
  SVG_STROKE_WIDTH,
  TRACKING,
} from "./class-map.js";

/** Turns an SVG mark into the literal Tailwind classes the web charts have always carried. */
export function toSvgClassName(mark: SvgMark): string {
  const out: (string | undefined)[] = [];
  if (mark.fill === "none") out.push("fill-none");
  else if (mark.fill === "current") out.push("fill-current");
  else if (mark.fill) out.push(mark.fillAlpha ? SVG_FILL_ALPHA[mark.fill]?.[mark.fillAlpha] : SVG_FILL[mark.fill]);
  if (mark.stroke) out.push(SVG_STROKE[mark.stroke]);
  if (mark.strokeWidth) out.push(SVG_STROKE_WIDTH[mark.strokeWidth]);
  if (mark.dash) out.push(SVG_DASH[mark.dash]);
  if (mark.font) out.push(FONT[mark.font]);
  if (mark.fontSize) out.push(SVG_FONT_SIZE[mark.fontSize]);
  if (mark.fontWeight) out.push(SVG_FONT_WEIGHT[mark.fontWeight]);
  if (mark.uppercase) out.push("uppercase");
  if (mark.tracking) out.push(TRACKING[mark.tracking]);
  return out.filter(Boolean).join(" ");
}
