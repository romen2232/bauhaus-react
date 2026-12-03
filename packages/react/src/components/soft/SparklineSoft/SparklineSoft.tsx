"use client";
import { sparklineMarksSoft } from "@bauhaus/core";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase.js";
import { sparklineClasses } from "../../_base/Sparkline/sparklineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { SoftTone } from "../../../lib/palette.js";

export type SparklineSoftProps = SparklineProps & {
  /** Tone of the end dot. Defaults to blue. */
  tone?: SoftTone;
};

const { root, caption, plot } = CHART_CLASSES.soft;

/** Soft sparkline: a charcoal line with one dot in a tone. */
export function SparklineSoft({ tone = "blue", ...props }: SparklineSoftProps) {
  return <SparklineBase {...props} classes={{ root, caption, plot, ...sparklineClasses(sparklineMarksSoft(tone)) }} />;
}
