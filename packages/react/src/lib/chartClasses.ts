import {
  DONUT_SWATCH_SHAPE,
  chartFramePlayfulRecipe,
  chartFrameSoftRecipe,
  chartFrameSwissRecipe,
  chartMarksPlayful,
  chartMarksSoft,
  chartMarksSwiss,
  type ChartFrameSlots,
  type ChartMarks,
} from "@bauhaus/core";
import type { Recipe } from "@bauhaus/core";
import { toClassName } from "../adapter/to-class-name.js";
import { toSvgClassName } from "../adapter/to-svg-class-name.js";
import { cn } from "./cn.js";

export type ChartLookClasses = {
  root: string;
  caption: string;
  plot: string;
  tooltip: string;
  tick: string;
  baseline: string;
  grid: string;
  valueLabel: string;
  centre: string;
  centreCaption: string;
  legend: string;
  /** Shape of a legend swatch for slice charts: a circle (Playful, Soft) or a square (Swiss). */
  swatchShape: "circle" | "square";
};

const slot = (recipe: Recipe<ChartFrameSlots>, name: ChartFrameSlots) => toClassName(recipe[name]);
const mark = (m: ChartMarks[keyof ChartMarks]) => (m ? toSvgClassName(m) : "");

/** Web-only literals the recipe cannot say: reset margin, stacking, no pointer events, flex gaps. */
const build = (recipe: Recipe<ChartFrameSlots>, marks: ChartMarks, swatchShape: ChartLookClasses["swatchShape"]): ChartLookClasses => ({
  root: cn(slot(recipe, "root"), "m-0"),
  caption: slot(recipe, "caption"),
  plot: slot(recipe, "plot"),
  tooltip: cn(slot(recipe, "tooltip"), "pointer-events-none z-10 whitespace-nowrap"),
  tick: mark(marks.tick),
  baseline: mark(marks.baseline),
  grid: mark(marks.grid),
  valueLabel: mark(marks.valueLabel),
  centre: mark(marks.centre),
  centreCaption: mark(marks.centreCaption),
  legend: cn(slot(recipe, "legend"), "gap-x-4 gap-y-1"),
  swatchShape,
});

/** Class strings per look, built from the core frame recipes and SVG marks. */
export const CHART_CLASSES: { playful: ChartLookClasses; soft: ChartLookClasses; swiss: ChartLookClasses } = {
  playful: build(chartFramePlayfulRecipe, chartMarksPlayful, DONUT_SWATCH_SHAPE.playful),
  soft: build(chartFrameSoftRecipe, chartMarksSoft, DONUT_SWATCH_SHAPE.soft),
  swiss: build(chartFrameSwissRecipe, chartMarksSwiss, DONUT_SWATCH_SHAPE.swiss),
};
