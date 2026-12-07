import type { FillColor } from "@bauhaus/tokens";
import type { SvgMark } from "../svg-mark.ts";

const DEFAULT_TONES: FillColor[] = ["red"];

/**
 * Playful bars: one series, one colour (red, the square's colour), each outlined in 2px ink. `tones` cycles
 * other colours by position (`[]` means the default). While a bar is highlighted (`hasHighlight`), every
 * other bar turns paper so the highlighted one stands out in its own tone.
 */
export function barMarkPlayful(tones?: FillColor[], hasHighlight = false): (index: number, isHighlighted: boolean) => SvgMark {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  return (index, isHighlighted) => ({
    fill: hasHighlight && !isHighlighted ? "paper" : cycle[index % cycle.length]!,
    stroke: "ink",
    strokeWidth: 2,
  });
}

/** Whether `highlight` names one of the bars (or points): an unknown label leaves every mark in its tone. */
export const hasHighlightLabel = (data: readonly { label: string }[], highlight: string | undefined): boolean =>
  highlight !== undefined && data.some((d) => d.label === highlight);
