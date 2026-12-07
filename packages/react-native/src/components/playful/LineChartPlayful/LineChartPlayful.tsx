import { LINE_LOOK, chartFramePlayfulRecipe, chartMarksPlayful, lineMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type LineChartPlayfulProps = LineChartProps & {
  /**
   * Series tones, cycled by position. Defaults to red, blue, yellow.
   * @default ["red", "blue", "yellow"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/**
 * Playful line chart: each series in a palette colour over a solid 7px ink casing, told apart by dash pattern
 * as well as colour; points outlined in ink, the highlighted one paper-filled.
 */
export function LineChartPlayful({ tones, ...props }: LineChartPlayfulProps) {
  return <LineChartBase {...props} frame={frame} marks={chartMarksPlayful} lineMarks={lineMarksPlayful(tones)} {...LINE_LOOK.playful} />;
}
