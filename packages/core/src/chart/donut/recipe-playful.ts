import type { FillColor } from "@bauhaus/tokens";
import type { DonutMarks, SliceMark } from "./types.ts";

const DEFAULT_COLORS: FillColor[] = ["red", "blue", "yellow"];

/** Playful donut: palette fills cycled by position, each slice outlined in 2px ink. */
export function donutMarksPlayful(colors?: FillColor[]): DonutMarks {
  const cycle = colors && colors.length > 0 ? colors : DEFAULT_COLORS;
  const slice: SliceMark = (index) => ({ fill: cycle[index % cycle.length]!, stroke: "ink", strokeWidth: 2 });
  return { slice, swatch: slice, track: { fill: "paper", stroke: "ink", strokeWidth: 2 } };
}
