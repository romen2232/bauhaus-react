import { LINE_LOOK, chartFrameSoftRecipe, chartMarksSoft, lineMarksSoft } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type LineChartSoftProps = LineChartProps & {
  /** Tone of the highlighted point. The highlighted point always prints its value. */
  tone?: SoftTone;
};

const frame = chartFrameStyles(chartFrameSoftRecipe);

/** Soft line chart: charcoal lines told apart by dash pattern, one highlighted point in a tone, no gridlines. */
export function LineChartSoft({ tone = "blue", ...props }: LineChartSoftProps) {
  return <LineChartBase {...(props as LineChartProps)} frame={frame} marks={chartMarksSoft} lineMarks={lineMarksSoft(tone)} {...LINE_LOOK.soft} />;
}
