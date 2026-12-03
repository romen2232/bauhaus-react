import type { SoftTone } from "@bauhaus/tokens";
import { softToneFill } from "../soft-tone.ts";
import type { SvgMark } from "../svg-mark.ts";

/** Soft bars: charcoal, with the highlighted bar in a tone. */
export function barMarkSoft(tone: SoftTone = "blue"): (index: number, isHighlighted: boolean) => SvgMark {
  return (_index, isHighlighted) => ({ fill: isHighlighted ? softToneFill(tone) : "charcoal" });
}
