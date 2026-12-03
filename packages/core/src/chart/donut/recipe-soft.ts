import type { SoftTone } from "@bauhaus/tokens";
import { softToneFill } from "../soft-tone.ts";
import type { SvgMark } from "../svg-mark.ts";
import type { DonutMarks, SliceMark } from "./types.ts";

/** Charcoal tints (8.24, 4.86 and about 3.4 against paper). */
const TINTS: SvgMark[] = [{ fill: "charcoal" }, { fill: "charcoal", fillAlpha: 80 }, { fill: "charcoal", fillAlpha: 65 }];

/** Soft donut: three charcoal tints (the triad is reserved for meaning) split by paper gaps; one slice in a tone. */
export function donutMarksSoft(tone: SoftTone = "blue"): DonutMarks {
  const slice: SliceMark = (index, isHighlighted) => ({
    ...(isHighlighted ? { fill: softToneFill(tone) } : TINTS[index % TINTS.length]!),
    stroke: "paper",
    strokeWidth: 2,
  });
  return { slice, swatch: slice, track: { fill: "charcoal", fillAlpha: 10 } };
}
