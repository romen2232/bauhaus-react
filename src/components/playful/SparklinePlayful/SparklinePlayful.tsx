"use client";
import { SparklineBase, type SparklineProps } from "../../_base/Sparkline/SparklineBase.js";
import { CHART_CLASSES } from "../../../lib/chartClasses.js";
import { SVG_FILL_CLASSES, type FillColor } from "../../../lib/palette.js";

export type SparklinePlayfulProps = Omit<SparklineProps, "highlight"> & {
  /** Colour of the end dot. Defaults to blue. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

const { root, caption, plot } = CHART_CLASSES.playful;

/** Playful sparkline: an ink line ending in an ink-outlined dot in a palette colour. */
export function SparklinePlayful({ tone = "blue", ...props }: SparklinePlayfulProps) {
  return (
    <SparklineBase
      {...props}
      classes={{
        root,
        caption,
        plot,
        line: "stroke-bh-ink stroke-2",
        casing: "",
        dot: () => `${SVG_FILL_CLASSES[tone]} stroke-bh-ink stroke-2`,
      }}
    />
  );
}
