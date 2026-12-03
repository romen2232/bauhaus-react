"use client";
import { BAR_LOOK, barMarkPlayful } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

export type BarChartPlayfulProps = Omit<BarChartProps, "highlight"> & {
  /** Bar colours, cycled by position. Defaults to red, blue, yellow. */
  colors?: FillColor[];
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.playful;

/** Playful bar chart: bold fills cycled from the palette, each bar outlined in 2px ink. */
export function BarChartPlayful({ colors, ...props }: BarChartPlayfulProps) {
  const markOf = barMarkPlayful(colors);
  const mark = (index: number, isHighlighted: boolean) => toSvgClassName(markOf(index, isHighlighted));
  return <BarChartBase {...props} classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, mark }} {...BAR_LOOK.playful} />;
}
