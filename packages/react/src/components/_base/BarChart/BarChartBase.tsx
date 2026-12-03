"use client";
import { useState } from "react";
import { barLayout } from "@bauhaus/core";
import { formatNumber } from "../../../lib/chart.js";
import type { ChartLookClasses } from "../../../lib/chartClasses.js";
import type { ChartDatum } from "../../../lib/chartTypes.js";
import { ChartFrame, type ChartTooltipState, type CommonChartProps } from "../ChartFrame/ChartFrame.js";

export type BarChartProps = CommonChartProps & {
  data: ChartDatum[];
  /** Label of the bar to highlight (the first match). Its value is always printed. */
  highlight?: string;
};

export type BarChartClasses = Pick<
  ChartLookClasses,
  "root" | "caption" | "plot" | "tooltip" | "tick" | "baseline" | "grid" | "valueLabel"
> & { mark: (index: number, isHighlighted: boolean) => string };

export type BarChartBaseProps = BarChartProps & {
  classes: BarChartClasses;
  gridlines: boolean;
  barRadius: number;
};

/**
 * Internal: vertical bar chart. The value axis always includes zero and negative bars hang below
 * the baseline. Marks are not focusable; hovering a category's hit area shows a tooltip, and the
 * frame's data table carries the same values. The geometry comes from core `barLayout`.
 */
export function BarChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  className,
  ref,
  data,
  highlight,
  classes,
  gridlines,
  barRadius,
}: BarChartBaseProps) {
  const [hover, setHover] = useState<(NonNullable<ChartTooltipState> & { index: number }) | null>(null);
  const table = barLayout({ data, width: 0, height, highlight, showValues, formatValue }).table;

  return (
    <ChartFrame
      title={title}
      hideTitle={hideTitle}
      height={height}
      table={table}
      classes={classes}
      className={className}
      ref={ref}
      tooltip={hover}
    >
      {(width) => {
        const layout = barLayout({ data, width, height, highlight, showValues, formatValue });
        return (
          <>
            {layout.ticks.map((t, i) => (
              <g key={`t${i}`}>
                {gridlines && <line data-chart-grid="" className={classes.grid} {...layout.grid[i]!} />}
                <text className={classes.tick} x={t.x} y={t.y} textAnchor={t.anchor} dominantBaseline="middle">
                  {t.text}
                </text>
              </g>
            ))}
            {layout.bars.map((b) => (
              <rect
                key={`m${b.index}`}
                data-chart-mark=""
                className={classes.mark(b.index, b.isHighlighted)}
                x={b.x}
                y={b.y}
                width={b.width}
                height={b.height}
                rx={barRadius}
              />
            ))}
            <line data-chart-baseline="" className={classes.baseline} {...layout.baseline} />
            {layout.categories.map((c, i) => (
              <text key={`c${i}`} data-chart-category="" className={classes.tick} x={c.x} y={c.y} textAnchor={c.anchor}>
                {c.text}
              </text>
            ))}
            {layout.valueLabels.map((v, i) => (
              <text key={`v${i}`} data-chart-label="" className={classes.valueLabel} x={v.x} y={v.y} textAnchor={v.anchor}>
                {v.text}
              </text>
            ))}
            {layout.hits.map((h) => (
              <rect
                key={`h${h.index}`}
                data-chart-hit=""
                x={h.x}
                y={h.y}
                width={h.width}
                height={h.height}
                fill="none"
                pointerEvents="all"
                onPointerEnter={() => setHover({ index: h.index, ...h.tooltip })}
                onPointerLeave={() => setHover((cur) => (cur?.index === h.index ? null : cur))}
              />
            ))}
          </>
        );
      }}
    </ChartFrame>
  );
}
