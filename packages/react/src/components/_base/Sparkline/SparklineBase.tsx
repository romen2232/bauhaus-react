"use client";
import { sparklineLayout } from "@bauhaus/core";
import { formatNumber } from "../../../lib/chart.js";
import type { ChartLookClasses } from "../../../lib/chartClasses.js";
import type { ChartDatum } from "../../../lib/chartTypes.js";
import { ChartFrame, type CommonChartProps } from "../ChartFrame/ChartFrame.js";

export type SparklineProps = Pick<
  CommonChartProps,
  "title" | "hideTitle" | "height" | "formatValue" | "className" | "ref"
> & {
  data: ChartDatum[];
  /** Label of the point that carries the dot. Defaults to the last point. */
  highlight?: string;
};

export type SparklineClasses = Pick<ChartLookClasses, "root" | "caption" | "plot"> & {
  line: string;
  /** Stroke class of a casing path drawn under the line; empty for none. */
  casing: string;
  dot: (isHighlighted: boolean) => string;
};

export type SparklineBaseProps = SparklineProps & { classes: SparklineClasses };

const DOT_RADIUS = 3;

/**
 * Internal: a compact trend line. No axes, tooltip or hit areas; the data table carries the values.
 * The dot marks the highlighted point, or the last one. The geometry comes from core `sparklineLayout`.
 */
export function SparklineBase({
  title,
  hideTitle,
  height = 32,
  formatValue = formatNumber,
  className,
  ref,
  data,
  highlight,
  classes,
}: SparklineBaseProps) {
  const { table } = sparklineLayout({ data, width: 0, height, highlight, formatValue });

  return (
    <ChartFrame
      title={title}
      hideTitle={hideTitle}
      height={height}
      table={table}
      classes={{ root: classes.root, caption: classes.caption, plot: classes.plot, tooltip: "" }}
      className={className}
      ref={ref}
    >
      {(width) => {
        const { d, dot } = sparklineLayout({ data, width, height, highlight, formatValue });
        return (
          <>
            {d && classes.casing && (
              <path data-chart-line="" className={classes.casing} d={d} fill="none" strokeLinejoin="round" strokeLinecap="round" />
            )}
            {d && <path data-chart-line="" className={classes.line} d={d} fill="none" strokeLinejoin="round" strokeLinecap="round" />}
            {dot && <circle data-chart-mark="" className={classes.dot(true)} cx={dot.cx} cy={dot.cy} r={DOT_RADIUS} />}
          </>
        );
      }}
    </ChartFrame>
  );
}
