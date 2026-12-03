"use client";
import { sparklineMarksPlayful } from "@bauhaus/core";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase.js";
import { sparklineClasses } from "../../_base/Sparkline/sparklineClasses.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import type { FillColor } from "../../../lib/palette.js";

export type SparklinePlayfulProps = Omit<SparklineProps, "highlight"> & {
  /** Colour of the end dot. Defaults to red. */
  color?: FillColor;
};

const { root, caption, plot } = CHART_CLASSES.playful;

/** Playful sparkline: an ink line ending in an ink-outlined dot in a palette colour. */
export function SparklinePlayful({ color = "red", ...props }: SparklinePlayfulProps) {
  return <SparklineBase {...props} classes={{ root, caption, plot, ...sparklineClasses(sparklineMarksPlayful(color)) }} />;
}
