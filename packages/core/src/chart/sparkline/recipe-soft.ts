import type { SoftTone } from "@bauhaus/tokens";
import { softToneFill } from "../soft-tone.ts";
import type { SparklineMarks } from "./types.ts";

/** Soft sparkline: a charcoal line with one dot in a tone. */
export function sparklineMarksSoft(tone: SoftTone = "blue"): SparklineMarks {
  return { line: { stroke: "charcoal", strokeWidth: 2 }, casing: null, dot: () => ({ fill: softToneFill(tone) }) };
}
