import { DONUT_MAX_SLICES, DONUT_SWATCH_SHAPE, chartFramePlayfulRecipe, chartMarksPlayful, donutMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type DonutChartPlayfulProps = Omit<DonutChartProps, "highlight"> & {
  /**
   * Slice tones, cycled by position. Defaults to red, blue, yellow.
   * @default ["red", "blue", "yellow"]
   */
  tones?: FillColor[];
  /** @deprecated Renamed to `tones` in 1.0. */
  colors?: never;
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/** Playful donut chart: up to six slices in palette colours, each outlined in 2px ink. */
export function DonutChartPlayful({ tones, ...props }: DonutChartPlayfulProps) {
  return <DonutChartBase {...props} frame={frame} marks={chartMarksPlayful} donutMarks={donutMarksPlayful(tones)} maxSlices={DONUT_MAX_SLICES.playful} swatchShape={DONUT_SWATCH_SHAPE.playful} />;
}
