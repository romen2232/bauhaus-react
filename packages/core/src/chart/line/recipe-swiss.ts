import type { SvgMark } from "../svg-mark.ts";
import type { LineMarks } from "./types.ts";

const LINES: SvgMark[] = [
  { stroke: "ink", strokeWidth: 1 },
  { stroke: "charcoal", strokeWidth: 1, dash: "6 4" },
  { stroke: "mutedText", strokeWidth: 1, dash: "1 4" },
];
const POINTS: SvgMark[] = [{ fill: "ink" }, { fill: "charcoal" }, { fill: "mutedText" }];

/** Swiss lines: solid ink, dashed charcoal, dotted muted-text hairlines (each at least 3:1 on white and paper); one accent point at most. */
export function lineMarksSwiss(): LineMarks {
  return {
    line: (i) => LINES[i % LINES.length]!,
    casing: null,
    point: (i, isHighlighted) => (isHighlighted ? { fill: "accent" } : POINTS[i % POINTS.length]!),
  };
}
