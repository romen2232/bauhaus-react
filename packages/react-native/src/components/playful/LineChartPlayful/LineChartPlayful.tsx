import { LINE_LOOK, chartFramePlayfulRecipe, chartMarksPlayful, lineMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

type DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;

export type LineChartPlayfulProps = DistributiveOmit<LineChartProps, "highlight"> & {
  /** Series colours, cycled by position. Defaults to red, blue, yellow. */
  colors?: FillColor[];
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/** Playful line chart: each series in a palette colour over a 7px ink casing; points outlined in ink. */
export function LineChartPlayful({ colors, ...props }: LineChartPlayfulProps) {
  return <LineChartBase {...(props as LineChartProps)} frame={frame} marks={chartMarksPlayful} lineMarks={lineMarksPlayful(colors)} {...LINE_LOOK.playful} />;
}
