"use client";
import { sparklineMarksSwiss } from "@bauhaus/core";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase.js";
import { sparklineClasses } from "../../_base/Sparkline/sparklineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";

export type SparklineSwissProps = SparklineProps;

const { root, caption, plot } = CHART_CLASSES.swiss;
const classes = { root, caption, plot, ...sparklineClasses(sparklineMarksSwiss()) };


/** Swiss sparkline: a 1px ink line with a single accent dot. */
export function SparklineSwiss(props: SparklineSwissProps) {
  return <SparklineBase {...props} classes={classes} />;
}
