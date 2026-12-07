"use client";
import { LINE_LOOK, lineMarksSwiss } from "@bauhaus/core";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase.js";
import { lineClasses } from "../../_base/LineChart/lineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";

export type LineChartSwissProps = LineChartProps;

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend } = CHART_CLASSES.swiss;
const classes = { root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend, ...lineClasses(lineMarksSwiss()) };

/** Swiss line chart: 1px lines on rule gridlines (solid ink, dashed charcoal, dotted muted), one accent point at most. */
export function LineChartSwiss(props: LineChartSwissProps) {
  return <LineChartBase {...props} classes={classes} {...LINE_LOOK.swiss} />;
}
