import { DONUT_MAX_SLICES, chartFramePlayfulRecipe, chartMarksPlayful, donutMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type DonutChartPlayfulProps = Omit<DonutChartProps, "highlight"> & {
  /** Slice colours, cycled by position. Defaults to red, blue, yellow. */
  colors?: FillColor[];
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/** Playful donut chart: up to six slices in palette colours, each outlined in 2px ink. */
export function DonutChartPlayful({ colors, ...props }: DonutChartPlayfulProps) {
  return <DonutChartBase {...props} frame={frame} marks={chartMarksPlayful} donutMarks={donutMarksPlayful(colors)} maxSlices={DONUT_MAX_SLICES.playful} />;
}
