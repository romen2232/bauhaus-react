import { BAR_LOOK, barMarkPlayful, hasHighlightLabel, chartFramePlayfulRecipe, chartMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type BarChartPlayfulProps = BarChartProps & {
  /**
   * Bar tones, cycled by position. Defaults to red for every bar.
   * @default ["red"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/**
 * Playful bar chart: one series, one colour (red, the square's colour), each bar outlined in 2px ink.
 * `highlight` prints that bar's value and sets every other bar to paper; `tones` cycles other colours by position.
 */
export function BarChartPlayful({ tones, ...props }: BarChartPlayfulProps) {
  const mark = barMarkPlayful(tones, hasHighlightLabel(props.data, props.highlight));
  return <BarChartBase {...props} frame={frame} marks={chartMarksPlayful} mark={mark} {...BAR_LOOK.playful} />;
}
