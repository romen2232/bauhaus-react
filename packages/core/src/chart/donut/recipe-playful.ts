import type { FillColor } from "@bauhaus/tokens";
import type { DonutMarks, SliceMark } from "./types.ts";

const DEFAULT_TONES: FillColor[] = ["red", "blue", "yellow"];

/** Playful donut: palette fills cycled by position, each slice outlined in 2px ink. */
export function donutMarksPlayful(tones?: FillColor[]): DonutMarks {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  const slice: SliceMark = (index) => ({ fill: cycle[index % cycle.length]!, stroke: "ink", strokeWidth: 2 });
  return { slice, swatch: slice, track: { fill: "paper", stroke: "ink", strokeWidth: 2 } };
}
