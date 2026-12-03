import type { SvgMark } from "../svg-mark.ts";

/** Swiss bars: ink, with at most one accent bar. */
export function barMarkSwiss(): (index: number, isHighlighted: boolean) => SvgMark {
  return (_index, isHighlighted) => ({ fill: isHighlighted ? "accent" : "ink" });
}
