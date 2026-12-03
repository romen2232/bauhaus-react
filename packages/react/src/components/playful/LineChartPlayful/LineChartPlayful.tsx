"use client";
import { LINE_LOOK, lineMarksPlayful } from "@bauhaus/core";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase.js";
import { lineClasses } from "../../_base/LineChart/lineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type LineChartPlayfulProps = DistributiveOmit<LineChartProps, "highlight"> & {
  /** Series colours, cycled by position. Defaults to red, blue, yellow. */
  colors?: FillColor[];
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.playful;

/**
 * Playful line chart: each series in a palette colour over a 2px ink casing, so light colours
 * (yellow, sky, pink, orange) still reach 3:1 against the paper. Points are outlined in ink.
 */
export function LineChartPlayful({ colors, ...props }: LineChartPlayfulProps) {
  return (
    <LineChartBase
      {...(props as LineChartProps)}
      classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, ...lineClasses(lineMarksPlayful(colors)) }}
      {...LINE_LOOK.playful}
    />
  );
}
