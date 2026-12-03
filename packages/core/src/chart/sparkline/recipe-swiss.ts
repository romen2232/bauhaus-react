import type { SparklineMarks } from "./types.ts";

/** Swiss sparkline: a 1px ink line with a single accent dot. */
export function sparklineMarksSwiss(): SparklineMarks {
  return { line: { stroke: "ink", strokeWidth: 1 }, casing: null, dot: () => ({ fill: "accent" }) };
}
