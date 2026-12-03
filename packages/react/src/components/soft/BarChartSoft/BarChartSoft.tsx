"use client";
import { BAR_LOOK, barMarkSoft } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { SoftTone } from "../../../lib/palette.js";

export type BarChartSoftProps = BarChartProps & {
  /** Tone of the highlighted bar. The highlighted bar always prints its value. */
  tone?: SoftTone;
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.soft;

/** Soft bar chart: rounded charcoal bars, one highlighted bar in a tone, no gridlines. */
export function BarChartSoft({ tone = "blue", ...props }: BarChartSoftProps) {
  const markOf = barMarkSoft(tone);
  const mark = (index: number, isHighlighted: boolean) => toSvgClassName(markOf(index, isHighlighted));
  return <BarChartBase {...props} classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, mark }} {...BAR_LOOK.soft} />;
}
