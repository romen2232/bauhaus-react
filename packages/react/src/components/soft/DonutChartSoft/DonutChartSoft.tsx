"use client";
import { DONUT_MAX_SLICES, donutMarksSoft } from "@bauhaus/core";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase.js";
import { donutClasses } from "../../_base/DonutChart/donutClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { SoftTone } from "../../../lib/palette.js";

export type DonutChartSoftProps = DonutChartProps & {
  /** Tone of the highlighted slice. Without `highlight` every slice stays a charcoal tint and the tone is unused. */
  tone?: SoftTone;
};

const { root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape } = CHART_CLASSES.soft;

/**
 * Soft donut chart: slices cycle three charcoal tints (the triad is reserved for meaning), separated
 * by paper gaps, with one highlighted slice in a tone.
 */
export function DonutChartSoft({ tone = "blue", ...props }: DonutChartSoftProps) {
  return (
    <DonutChartBase
      {...props}
      classes={{ root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape, ...donutClasses(donutMarksSoft(tone)) }}
      maxSlices={DONUT_MAX_SLICES.soft}
    />
  );
}
