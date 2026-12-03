import { BAR_LOOK, barMarkPlayful, chartFramePlayfulRecipe, chartMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type BarChartPlayfulProps = Omit<BarChartProps, "highlight"> & {
  /** Bar colours, cycled by position. Defaults to red, blue, yellow. */
  colors?: FillColor[];
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/** Playful bar chart: bold fills cycled from the palette, each bar outlined in 2px ink. */
export function BarChartPlayful({ colors, ...props }: BarChartPlayfulProps) {
  return <BarChartBase {...props} frame={frame} marks={chartMarksPlayful} mark={barMarkPlayful(colors)} {...BAR_LOOK.playful} />;
}
