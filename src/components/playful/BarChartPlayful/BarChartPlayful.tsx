"use client";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import { SVG_FILL_CLASSES, type FillColor } from "../../../lib/palette.js";

export type BarChartPlayfulProps = BarChartProps & {
  /** Bar tones, cycled by position. Defaults to red for every bar. */
  tones?: FillColor[];
};

const DEFAULT_TONES: FillColor[] = ["red"];
const { root, caption, plot, tooltip, tick, baseline, grid, valueLabel } = CHART_CLASSES.playful;

/**
 * Playful bar chart: one series, one colour (red, the square's colour), each bar outlined in 2px ink.
 * `highlight` prints that bar's value and sets every other bar to paper so it stands out; `tones`
 * cycles other colours by position.
 */
export function BarChartPlayful({ tones, ...props }: BarChartPlayfulProps) {
  const cycle = tones && tones.length > 0 ? tones : DEFAULT_TONES;
  const hasHighlight = props.highlight !== undefined && props.data.some((d) => d.label === props.highlight);
  const mark = (index: number, isHighlighted: boolean) => {
    const fill = hasHighlight && !isHighlighted ? "paper" : cycle[index % cycle.length]!;
    return `${SVG_FILL_CLASSES[fill]} stroke-bh-ink stroke-2`;
  };
  return (
    <BarChartBase
      {...props}
      classes={{ root, caption, plot, tooltip, tick, baseline, grid, valueLabel, mark }}
      gridlines={false}
      barRadius={0}
    />
  );
}
