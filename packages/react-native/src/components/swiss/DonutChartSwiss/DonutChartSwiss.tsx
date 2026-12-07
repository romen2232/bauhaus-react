import { DONUT_MAX_SLICES, DONUT_SWATCH_SHAPE, chartFrameSwissRecipe, chartMarksSwiss, donutMarksSwiss } from "@bauhaus/core";
import { DonutChartBase, type DonutChartProps } from "../../_base/DonutChart/DonutChartBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type DonutChartSwissProps = DonutChartProps;

const frame = chartFrameStyles(chartFrameSwissRecipe);
const donutMarks = donutMarksSwiss();

/** Swiss donut chart: at most three slices in ink, charcoal and one accent, split by 1px white gaps. */
export function DonutChartSwiss(props: DonutChartSwissProps) {
  return <DonutChartBase {...props} frame={frame} marks={chartMarksSwiss} donutMarks={donutMarks} maxSlices={DONUT_MAX_SLICES.swiss} swatchShape={DONUT_SWATCH_SHAPE.swiss} />;
}
