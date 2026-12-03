import type { Recipe } from "../recipe/types.ts";
import type { ChartFrameSlots, ChartMarks } from "./frame-recipe-playful.ts";
import type { SvgMark } from "./svg-mark.ts";

const tick: SvgMark = { fill: "mutedText", font: "grotesk", fontSize: 11, fontWeight: "normal" };

/** Swiss chart frame: an uppercase label caption, a square outlined tooltip, hairline rules. */
export const chartFrameSwissRecipe: Recipe<ChartFrameSlots> = {
  root: { box: { layout: "column", gap: 2, fg: "ink", position: "relative" }, focusRing: false },
  caption: { box: { font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label" }, focusRing: false },
  plot: { box: { position: "relative", w: "full" }, focusRing: false },
  tooltip: {
    box: { position: { absolute: {} }, bg: "paperWhite", border: { width: 1, color: "ink" }, px: 2, py: 1, font: "grotesk", text: "xs", weight: "normal" },
    focusRing: false,
  },
  legend: { box: { layout: "row", wrap: true, font: "grotesk", text: "xs", weight: "normal" }, focusRing: false },
};

export const chartMarksSwiss: ChartMarks = {
  tick,
  category: tick,
  baseline: { stroke: "ink", strokeWidth: 1 },
  grid: { stroke: "rule", strokeWidth: 1 },
  valueLabel: { fill: "ink", font: "grotesk", fontSize: 12, fontWeight: "normal" },
  centre: { fill: "ink", font: "grotesk", fontSize: 30, fontWeight: "normal", tracking: "display" },
  centreCaption: { fill: "mutedText", font: "grotesk", fontSize: 11, fontWeight: "normal", uppercase: true, tracking: "label" },
};
