import type { FillColor } from "@bauhaus/tokens";
import type { LineMarks } from "./types.ts";

const DEFAULT_COLORS: FillColor[] = ["red", "blue", "yellow"];

/** Playful lines: each series in a palette colour over a 7px ink casing; points outlined in ink. */
export function lineMarksPlayful(colors?: FillColor[]): LineMarks {
  const cycle = colors && colors.length > 0 ? colors : DEFAULT_COLORS;
  const colour = (i: number) => cycle[i % cycle.length]!;
  return {
    line: (i) => ({ stroke: colour(i), strokeWidth: 3 }),
    casing: { stroke: "ink", strokeWidth: 7 },
    point: (i) => ({ fill: colour(i), stroke: "ink", strokeWidth: 2 }),
  };
}
