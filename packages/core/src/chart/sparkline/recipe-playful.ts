import type { FillColor } from "@bauhaus/tokens";
import type { SparklineMarks } from "./types.ts";

/** Playful sparkline: an ink line ending in an ink-outlined dot in a palette colour. */
export function sparklineMarksPlayful(tone: FillColor = "blue"): SparklineMarks {
  return {
    line: { stroke: "ink", strokeWidth: 2 },
    casing: null,
    dot: () => ({ fill: tone, stroke: "ink", strokeWidth: 2 }),
  };
}
