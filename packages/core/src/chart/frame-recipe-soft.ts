import type { Recipe } from "../recipe/types.ts";
import type { ChartFrameSlots, ChartMarks } from "./frame-recipe-playful.ts";
import type { SvgMark } from "./svg-mark.ts";

const tick: SvgMark = { fill: "charcoal", font: "body", fontSize: 11 };

/** Soft chart frame: charcoal text, a pill tooltip. */
export const chartFrameSoftRecipe: Recipe<ChartFrameSlots> = {
  root: { box: { layout: "column", gap: 2, fg: "charcoal", position: "relative" }, focusRing: false },
  caption: { box: { font: "display", text: "base" }, focusRing: false },
  plot: { box: { position: "relative", w: "full" }, focusRing: false },
  tooltip: { box: { position: { absolute: {} }, bg: "charcoal", fg: "paper", radius: "full", px: 3, py: 1, font: "body", text: "xs" }, focusRing: false },
  legend: { box: { layout: "row", wrap: true, font: "body", text: "xs" }, focusRing: false },
};

export const chartMarksSoft: ChartMarks = {
  tick,
  category: tick,
  baseline: { stroke: "charcoal", strokeWidth: 1 },
  valueLabel: { fill: "charcoal", font: "body", fontSize: 12 },
  centre: { fill: "charcoal", font: "display", fontSize: 30 },
  centreCaption: { fill: "charcoal", font: "body", fontSize: 12 },
};
