import { BAR_LOOK, barMarkSwiss, chartFrameSwissRecipe, chartMarksSwiss } from "@bauhaus/core";
import { BarChartBase, type BarChartProps } from "../../_base/BarChart/BarChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type BarChartSwissProps = BarChartProps;

const frame = chartFrameStyles(chartFrameSwissRecipe);
const mark = barMarkSwiss();

/** Swiss bar chart: square ink bars on 1px rule gridlines, one accent bar at most. */
export function BarChartSwiss(props: BarChartSwissProps) {
  return <BarChartBase {...props} frame={frame} marks={chartMarksSwiss} mark={mark} {...BAR_LOOK.swiss} />;
}
