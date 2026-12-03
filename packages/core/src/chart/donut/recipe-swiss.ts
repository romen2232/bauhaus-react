import type { SvgMark } from "../svg-mark.ts";
import type { DonutMarks, SliceMark } from "./types.ts";

const PALETTE = ["ink", "charcoal", "accent"] as const;
const OTHERS = ["ink", "charcoal"] as const;

/** Without a highlight the slices follow the palette; with one, it takes the accent. */
const fillOf = (index: number, isHighlighted: boolean, highlightIndex: number) => {
  if (highlightIndex < 0) return PALETTE[index % PALETTE.length]!;
  if (isHighlighted) return "accent";
  const rank = index - (highlightIndex < index ? 1 : 0);
  return OTHERS[rank % OTHERS.length]!;
};

/** Swiss donut: ink, charcoal and one accent, split by 1px white hairlines. */
export function donutMarksSwiss(): DonutMarks {
  const slice: SliceMark = (index, isHighlighted, highlightIndex) => ({
    fill: fillOf(index, isHighlighted, highlightIndex),
    stroke: "paperWhite",
    strokeWidth: 1,
  });
  // The accent appears once per chart: its legend swatch is an ink-outlined paper square instead.
  const swatch: SliceMark = (index, isHighlighted, highlightIndex): SvgMark => {
    const fill = fillOf(index, isHighlighted, highlightIndex);
    return fill === "accent" ? { fill: "paperWhite", stroke: "ink", strokeWidth: 1 } : { fill };
  };
  return { slice, swatch, track: { fill: "rule" } };
}
