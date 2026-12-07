"use client";
import { useState } from "react";
import { lineLayout, lineSeries } from "@bauhaus/core";
import { formatNumber } from "../../../lib/chart.js";
import type { ChartLookClasses } from "../../../lib/chartClasses.js";
import type { ChartDatum, ChartSeries } from "../../../lib/chartTypes.js";
import { ChartFrame, type ChartTooltipState, type CommonChartProps } from "../ChartFrame/ChartFrame.js";

export type LineChartProps = CommonChartProps &
  ({ data: ChartDatum[]; series?: never } | { series: ChartSeries[]; data?: never }) & {
    /** Label of the point to highlight on the first series. Its value is always printed. */
    highlight?: string;
  };

export type LineChartClasses = Pick<
  ChartLookClasses,
  "root" | "caption" | "plot" | "tooltip" | "tick" | "baseline" | "grid" | "valueLabel" | "legend"
> & {
  line: (seriesIndex: number) => string;
  /** Stroke class of a casing path drawn under every line; empty for none. */
  casing: string;
  point: (seriesIndex: number, isHighlighted: boolean) => string;
};

export type LineChartBaseProps = LineChartProps & {
  classes: LineChartClasses;
  gridlines: boolean;
};

const POINT_RADIUS = 4;

/**
 * Internal: line chart with up to three series. The value axis does not force zero. Marks are not
 * focusable; hovering a category column shows a tooltip with every series value, and the frame's
 * data table carries the same values. Two or more series get a decorative (`aria-hidden`) legend whose
 * swatches reuse each series' line classes, so colour and dash pattern match the chart. The geometry
 * comes from core `lineLayout`.
 */
export function LineChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  className,
  ref,
  data,
  series,
  highlight,
  classes,
  gridlines,
}: LineChartBaseProps) {
  const [hover, setHover] = useState<(NonNullable<ChartTooltipState> & { index: number }) | null>(null);
  const all = lineSeries({ data, series });
  const table = lineLayout({ series: all, width: 0, height, highlight, showValues, formatValue }).table;

  const legend =
    all.length > 1 ? (
      <ul aria-hidden="true" className={classes.legend}>
        {all.map((s, si) => (
          <li key={si} data-chart-legend="" className="flex items-center gap-1.5">
            <svg width={28} height={12} viewBox="0 0 28 12" aria-hidden="true" className="shrink-0">
              {classes.casing && <line className={classes.casing} x1={5} x2={23} y1={6} y2={6} strokeLinecap="round" />}
              <line className={classes.line(si)} x1={5} x2={23} y1={6} y2={6} strokeLinecap="round" />
            </svg>
            <span>{s.label}</span>
          </li>
        ))}
      </ul>
    ) : undefined;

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
      after={legend}
    >
      {(width) => {
        const layout = lineLayout({ series: all, width, height, highlight, showValues, formatValue });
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
            <line data-chart-baseline="" className={classes.baseline} {...layout.baseline} />
            {layout.lines.map((l) => (
              <g key={`l${l.seriesIndex}`}>
                {classes.casing && (
                  <path data-chart-line="" className={classes.casing} d={l.d} fill="none" strokeLinejoin="round" strokeLinecap="round" />
                )}
                <path data-chart-line="" className={classes.line(l.seriesIndex)} d={l.d} fill="none" strokeLinejoin="round" strokeLinecap="round" />
              </g>
            ))}
            {layout.points.map((p, i) => (
              <circle
                key={`p${i}`}
                data-chart-mark=""
                className={classes.point(p.seriesIndex, p.isHighlighted)}
                cx={p.cx}
                cy={p.cy}
                r={POINT_RADIUS}
              />
            ))}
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
