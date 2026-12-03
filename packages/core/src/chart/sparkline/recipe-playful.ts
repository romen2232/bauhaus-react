import type { FillColor } from "@bauhaus/tokens";
import type { SparklineMarks } from "./types.ts";

/** Playful sparkline: an ink line ending in an ink-outlined dot in a palette colour. */
export function sparklineMarksPlayful(color: FillColor = "red"): SparklineMarks {
  return {
    line: { stroke: "ink", strokeWidth: 2 },
    casing: null,
    dot: () => ({ fill: color, stroke: "ink", strokeWidth: 2 }),
  };
}
