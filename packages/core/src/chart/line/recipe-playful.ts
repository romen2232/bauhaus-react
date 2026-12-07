import type { FillColor } from "@bauhaus/tokens";
import type { SvgMark } from "../svg-mark.ts";
import type { LineMarks } from "./types.ts";

const DEFAULT_TONES: FillColor[] = ["red", "blue", "yellow"];
/** Series differ by dash pattern as well as colour (solid, dashed, dotted), so colour is never the only cue. */
const DASHES: (SvgMark["dash"] | undefined)[] = [undefined, "6 4", "1 4"];

/**
 * Playful lines: each series in a palette colour over a solid 7px ink casing, so light colours still reach 3:1;
 * points outlined in ink. The highlighted point (first series) is paper-filled.
 */
export function lineMarksPlayful(tones?: FillColor[]): LineMarks {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  const tone = (i: number) => cycle[i % cycle.length]!;
  return {
    line: (i) => {
      const dash = DASHES[i % DASHES.length];
      return { stroke: tone(i), strokeWidth: 3, ...(dash ? { dash } : {}) };
    },
    casing: { stroke: "ink", strokeWidth: 7 },
    point: (i, isHighlighted) => ({ fill: isHighlighted ? "paper" : tone(i), stroke: "ink", strokeWidth: 2 }),
  };
}
