"use client";
import { BAR_LOOK, barMarkSwiss } from "@bauhaus/core";
import { toSvgClassName } from "../../../adapter/to-svg-class-name.js";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";

export type BarChartSwissProps = BarChartProps;

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.swiss;
const markOf = barMarkSwiss();
const mark = (index: number, isHighlighted: boolean) => toSvgClassName(markOf(index, isHighlighted));

/** Swiss bar chart: square ink bars on 1px rule gridlines, one accent bar at most. */
export function BarChartSwiss(props: BarChartSwissProps) {
  return <BarChartBase {...props} classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, mark }} {...BAR_LOOK.swiss} />;
}
