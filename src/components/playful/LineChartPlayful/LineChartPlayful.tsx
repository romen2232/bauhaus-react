"use client";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import { SVG_FILL_CLASSES, SVG_STROKE_CLASSES, type FillColor } from "../../../lib/palette.js";

export type LineChartPlayfulProps = LineChartProps & {
  /** Series tones, cycled by position. Defaults to red, blue, yellow. */
  tones?: FillColor[];
};

const DEFAULT_TONES: FillColor[] = ["red", "blue", "yellow"];

const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel, legend } = CHART_CLASSES.playful;

/** Series are told apart by dash pattern as well as colour: solid, dashed, dotted. */
const DASHES = ["", " [stroke-dasharray:6_4]", " [stroke-dasharray:1_4]"];

/**
 * Playful line chart: each series in a palette colour over a 2px ink casing, so light colours
 * (yellow, sky, pink, orange) still reach 3:1 against the paper. Series also differ by dash pattern
 * (solid, dashed, dotted), so colour is never the only cue. Points are outlined in ink; the
 * highlighted point (first series) is paper-filled and prints its value.
 */
export function LineChartPlayful({ tones, ...props }: LineChartPlayfulProps) {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  const tone = (i: number) => cycle[i % cycle.length]!;
  return (
    <LineChartBase
      {...props}
      classes={{
        root,
        caption,
        plot,
        tooltip,
        tick,
        baseline,
        grid,
        valueLabel,
        legend,
        line: (i) => `${SVG_STROKE_CLASSES[tone(i)]} stroke-[3px]${DASHES[i % DASHES.length]!}`,
        casing: "stroke-bh-ink stroke-[7px]",
        point: (i, isHighlighted) =>
          `${isHighlighted ? SVG_FILL_CLASSES.paper : SVG_FILL_CLASSES[tone(i)]} stroke-bh-ink stroke-2`,
      }}
      gridlines={false}
    />
  );
}
