import { chartFrameSwissRecipe, sparklineMarksSwiss } from "@bauhaus/core";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type SparklineSwissProps = SparklineProps;

const frame = chartFrameStyles(chartFrameSwissRecipe);
const sparkMarks = sparklineMarksSwiss();

/** Swiss sparkline: a 1px ink line with a single accent dot. */
export function SparklineSwiss(props: SparklineSwissProps) {
  return <SparklineBase {...props} frame={frame} sparkMarks={sparkMarks} />;
}
