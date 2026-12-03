import { LINE_LOOK, chartFrameSwissRecipe, chartMarksSwiss, lineMarksSwiss } from "@bauhaus/core";
import { LineChartBase, type LineChartProps } from "../../_base/LineChart/LineChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type LineChartSwissProps = LineChartProps;

const frame = chartFrameStyles(chartFrameSwissRecipe);
const lineMarks = lineMarksSwiss();

/** Swiss line chart: 1px lines on rule gridlines (solid ink, dashed charcoal, dotted muted), one accent point at most. */
export function LineChartSwiss(props: LineChartSwissProps) {
  return <LineChartBase {...props} frame={frame} marks={chartMarksSwiss} lineMarks={lineMarks} {...LINE_LOOK.swiss} />;
}
