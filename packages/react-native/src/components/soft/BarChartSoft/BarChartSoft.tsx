import { BAR_LOOK, barMarkSoft, chartFrameSoftRecipe, chartMarksSoft } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type BarChartSoftProps = BarChartProps & {
  /** Tone of the highlighted bar. The highlighted bar always prints its value. */
  tone?: SoftTone;
};

const frame = chartFrameStyles(chartFrameSoftRecipe);

/** Soft bar chart: rounded charcoal bars, one highlighted bar in a tone, no gridlines. */
export function BarChartSoft({ tone = "blue", ...props }: BarChartSoftProps) {
  return <BarChartBase {...props} frame={frame} marks={chartMarksSoft} mark={barMarkSoft(tone)} {...BAR_LOOK.soft} />;
}
