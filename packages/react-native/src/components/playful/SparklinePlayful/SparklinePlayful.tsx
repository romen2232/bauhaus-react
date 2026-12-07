import { chartFramePlayfulRecipe, sparklineMarksPlayful } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase";
import { chartFrameStyles } from "../../_base/ChartFrame/ChartFrame";

export type SparklinePlayfulProps = Omit<SparklineProps, "highlight"> & {
  /** Colour of the end dot. Defaults to blue. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

const frame = chartFrameStyles(chartFramePlayfulRecipe);

/** Playful sparkline: an ink line ending in an ink-outlined dot in a palette colour. */
export function SparklinePlayful({ tone = "blue", ...props }: SparklinePlayfulProps) {
  return <SparklineBase {...props} frame={frame} sparkMarks={sparklineMarksPlayful(tone)} />;
}
