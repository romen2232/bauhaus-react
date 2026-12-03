import { chartFrameSoftRecipe, sparklineMarksSoft } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type SparklineSoftProps = SparklineProps & {
  /** Tone of the end dot. Defaults to blue. */
  tone?: SoftTone;
};

const frame = chartFrameStyles(chartFrameSoftRecipe);

/** Soft sparkline: a charcoal line with one dot in a tone. */
export function SparklineSoft({ tone = "blue", ...props }: SparklineSoftProps) {
  return <SparklineBase {...props} frame={frame} sparkMarks={sparklineMarksSoft(tone)} />;
}
