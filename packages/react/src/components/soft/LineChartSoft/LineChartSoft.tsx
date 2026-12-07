"use client";
import { LINE_LOOK, lineMarksSoft } from "@bauhaus/core";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase.js";
import { lineClasses } from "../../_base/LineChart/lineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { SoftTone } from "../../../lib/palette.js";

export type LineChartSoftProps = LineChartProps & {
  /** Tone of the highlighted point. The highlighted point always prints its value. */
  tone?: SoftTone;
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend } = CHART_CLASSES.soft;

/** Soft line chart: charcoal lines told apart by dash pattern, one highlighted point in a tone, no gridlines. */
export function LineChartSoft({ tone = "blue", ...props }: LineChartSoftProps) {
  return (
    <LineChartBase
      {...(props as LineChartProps)}
      classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend, ...lineClasses(lineMarksSoft(tone)) }}
      {...LINE_LOOK.soft}
    />
  );
}
