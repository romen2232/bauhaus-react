"use client";
import { DONUT_MAX_SLICES, donutMarksPlayful } from "@bauhaus/core";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase.js";
import { donutClasses } from "../../_base/DonutChart/donutClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

export type DonutChartPlayfulProps = Omit<DonutChartProps, "highlight"> & {
  /**
   * Slice tones, cycled by position. Defaults to red, blue, yellow.
   * @default ["red", "blue", "yellow"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const { root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape } = CHART_CLASSES.playful;

/** Playful donut chart: up to six slices in palette colours, each outlined in 2px ink. */
export function DonutChartPlayful({ tones, ...props }: DonutChartPlayfulProps) {
  return (
    <DonutChartBase
      {...props}
      classes={{ root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape, ...donutClasses(donutMarksPlayful(tones)) }}
      maxSlices={DONUT_MAX_SLICES.playful}
    />
  );
}
