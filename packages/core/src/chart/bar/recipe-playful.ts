import type { FillColor } from "@bauhaus/tokens";
import type { SvgMark } from "../svg-mark.ts";

const DEFAULT_COLORS: FillColor[] = ["red", "blue", "yellow"];

/** Playful bars: palette fills cycled by position, each outlined in 2px ink. `[]` means the default. */
export function barMarkPlayful(colors?: FillColor[]): (index: number, isHighlighted: boolean) => SvgMark {
  const cycle = colors && colors.length > 0 ? colors : DEFAULT_COLORS;
  return (index) => ({ fill: cycle[index % cycle.length]!, stroke: "ink", strokeWidth: 2 });
}
