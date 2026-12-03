import type { SoftTone } from "@bauhaus/tokens";
import { softToneFill } from "../soft-tone.ts";
import type { SvgMark } from "../svg-mark.ts";
import type { LineMarks } from "./types.ts";

const LINES: SvgMark[] = [
  { stroke: "charcoal", strokeWidth: 2 },
  { stroke: "charcoal", strokeWidth: 2, dash: "6 4" },
  { stroke: "charcoal", strokeWidth: 2, dash: "1 4" },
];

/** Soft lines: charcoal, told apart by dash pattern (the colour triad is reserved for meaning); one point in a tone. */
export function lineMarksSoft(tone: SoftTone = "blue"): LineMarks {
  return {
    line: (i) => LINES[i % LINES.length]!,
    casing: null,
    point: (_i, isHighlighted) => ({ fill: isHighlighted ? softToneFill(tone) : "charcoal" }),
  };
}
