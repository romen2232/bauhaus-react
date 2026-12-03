import type { Recipe } from "../recipe/types.ts";
import type { SvgMark } from "./svg-mark.ts";

export type ChartFrameSlots = "root" | "caption" | "plot" | "tooltip" | "legend";

export type ChartMarks = {
  tick: SvgMark;
  category: SvgMark;
  baseline: SvgMark;
  grid?: SvgMark;
  valueLabel: SvgMark;
  centre: SvgMark;
  centreCaption: SvgMark;
};

const tick: SvgMark = { fill: "ink", font: "body", fontSize: 11, fontWeight: "semibold" };

/** Playful chart frame: bold ink caption, a hard-shadowed tooltip. */
export const chartFramePlayfulRecipe: Recipe<ChartFrameSlots> = {
  root: { box: { layout: "column", gap: 2, fg: "ink", position: "relative" }, focusRing: false },
  caption: { box: { font: "display", text: "sm", weight: "black", uppercase: true, tracking: "wide" }, focusRing: false },
  plot: { box: { position: "relative", w: "full" }, focusRing: false },
  tooltip: {
    box: { position: { absolute: {} }, bg: "paperWhite", border: { width: 2, color: "ink" }, px: 2, py: 1, font: "body", text: "xs", weight: "semibold" },
    shadow: "hard",
    focusRing: false,
  },
  legend: { box: { layout: "row", wrap: true, font: "body", text: "xs", weight: "semibold" }, focusRing: false },
};

export const chartMarksPlayful: ChartMarks = {
  tick,
  category: tick,
  baseline: { stroke: "ink", strokeWidth: 2 },
  valueLabel: { fill: "ink", font: "display", fontSize: 12, fontWeight: "black" },
  centre: { fill: "ink", font: "display", fontSize: 30, fontWeight: "black" },
  centreCaption: { fill: "ink", font: "body", fontSize: 12, fontWeight: "semibold" },
};
