"use client";
import { DONUT_MAX_SLICES, donutMarksSwiss } from "@bauhaus/core";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase.js";
import { donutClasses } from "../../_base/DonutChart/donutClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";

export type DonutChartSwissProps = DonutChartProps;

const { root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape } = CHART_CLASSES.swiss;
const classes = { root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape, ...donutClasses(donutMarksSwiss()) };

/** Swiss donut chart: at most three slices in ink, charcoal and one accent, split by 1px white gaps. The accent appears once per chart. */
export function DonutChartSwiss(props: DonutChartSwissProps) {
  return <DonutChartBase {...props} classes={classes} maxSlices={DONUT_MAX_SLICES.swiss} />;
}
