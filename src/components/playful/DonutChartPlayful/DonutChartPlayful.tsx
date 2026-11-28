"use client";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import { SVG_FILL_CLASSES, type FillColor } from "../../../lib/palette.js";

export type DonutChartPlayfulProps = Omit<DonutChartProps, "highlight"> & {
  /** Slice tones, cycled by position. Defaults to red, blue, yellow. */
  tones?: FillColor[];
};

const DEFAULT_TONES: FillColor[] = ["red", "blue", "yellow"];

const { root, caption, plot, tooltip, valueLabel, centre, centreCaption, legend, swatchShape } = CHART_CLASSES.playful;

/** Playful donut chart: up to six slices in palette colours, each outlined in 2px ink. */
export function DonutChartPlayful({ tones, ...props }: DonutChartPlayfulProps) {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  const mark = (index: number) => `${SVG_FILL_CLASSES[cycle[index % cycle.length]!]} stroke-bh-ink stroke-2`;
  return (
    <DonutChartBase
      {...props}
      classes={{
        root,
        caption,
        plot,
        tooltip,
        valueLabel,
        centre,
        centreCaption,
        legend,
        swatchShape,
        mark,
        track: "fill-bh-paper stroke-bh-ink stroke-2",
      }}
      maxSlices={6}
    />
  );
}
