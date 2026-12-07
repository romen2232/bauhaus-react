"use client";
import { LINE_LOOK, lineMarksPlayful } from "@bauhaus/core";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase.js";
import { lineClasses } from "../../_base/LineChart/lineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

export type LineChartPlayfulProps = LineChartProps & {
  /**
   * Series tones, cycled by position. Defaults to red, blue, yellow.
   * @default ["red", "blue", "yellow"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend } = CHART_CLASSES.playful;

/**
 * Playful line chart: each series in a palette colour over a solid ink casing, so light colours
 * (yellow, sky, pink, orange) still reach 3:1 against the paper. Series also differ by dash pattern
 * (solid, dashed, dotted), so colour is never the only cue. Points are outlined in ink; the highlighted
 * point (first series) is paper-filled and prints its value.
 */
export function LineChartPlayful({ tones, ...props }: LineChartPlayfulProps) {
  return (
    <LineChartBase
      {...props}
      classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend, ...lineClasses(lineMarksPlayful(tones)) }}
      {...LINE_LOOK.playful}
    />
  );
}
