import { DONUT_MAX_SLICES, DONUT_SWATCH_SHAPE, chartFrameSoftRecipe, chartMarksSoft, donutMarksSoft } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type DonutChartSoftProps = DonutChartProps & {
  /** Tone of the highlighted slice. Without `highlight` every slice stays a charcoal tint and the tone is unused. */
  tone?: SoftTone;
};

const frame = chartFrameStyles(chartFrameSoftRecipe);

/** Soft donut chart: three charcoal tints split by paper gaps, with one highlighted slice in a tone. */
export function DonutChartSoft({ tone = "blue", ...props }: DonutChartSoftProps) {
  return <DonutChartBase {...props} frame={frame} marks={chartMarksSoft} donutMarks={donutMarksSoft(tone)} maxSlices={DONUT_MAX_SLICES.soft} swatchShape={DONUT_SWATCH_SHAPE.soft} />;
}
