"use client";
import { BAR_LOOK, barMarkPlayful, hasHighlightLabel } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

export type BarChartPlayfulProps = BarChartProps & {
  /**
   * Bar tones, cycled by position. Defaults to red for every bar.
   * @default ["red"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.playful;

/**
 * Playful bar chart: one series, one colour (red, the square's colour), each bar outlined in 2px ink.
 * `highlight` prints that bar's value and sets every other bar to paper; `tones` cycles other colours by position.
 */
export function BarChartPlayful({ tones, ...props }: BarChartPlayfulProps) {
  const markOf = barMarkPlayful(tones, hasHighlightLabel(props.data, props.highlight));
  const mark = (index: number, isHighlighted: boolean) => toSvgClassName(markOf(index, isHighlighted));
  return <BarChartBase {...props} classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, mark }} {...BAR_LOOK.playful} />;
}
