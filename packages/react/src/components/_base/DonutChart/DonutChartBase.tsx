"use client";
import { useState } from "react";
import { donutLayout } from "@bauhaus/core";
import { formatNumber } from "../../../lib/chart.js";
import type { ChartLookClasses } from "../../../lib/chartClasses.js";
import type { ChartDatum } from "../../../lib/chartTypes.js";
import { ChartFrame, type ChartTooltipState, type CommonChartProps } from "../ChartFrame/ChartFrame.js";

export type DonutChartProps = CommonChartProps & {
  data: ChartDatum[];
  /** Label of the slice to highlight (the first match among the slices drawn). */
  highlight?: string;
  /** Replaces the centre numeral, which defaults to the total. */
  centerLabel?: string;
  /** A small line under the centre numeral. */
  centerCaption?: string;
};

export type DonutChartClasses = Pick<
  ChartLookClasses,
  "root" | "caption" | "plot" | "tooltip" | "valueLabel" | "centre" | "centreCaption" | "legend" | "swatchShape"
> & {
  /** `highlightIndex` is the highlighted slice (-1 for none), for skins whose colours depend on it. */
  mark: (index: number, isHighlighted: boolean, highlightIndex: number) => string;
  /** Class of the empty ring drawn when the total is 0. */
  track: string;
  /** Class of a legend swatch; defaults to `mark`. */
  swatch?: (index: number, isHighlighted: boolean, highlightIndex: number) => string;
};

export type DonutChartBaseProps = DonutChartProps & {
  classes: DonutChartClasses;
  /** Slices beyond this limit are grouped into "Other". */
  maxSlices: number;
};

/**
 * Internal: donut chart. Negative and non-finite values count as 0 and slices beyond `maxSlices`
 * are grouped into "Other"; the data table lists exactly the slices drawn. Slices are not
 * focusable; hovering one shows a tooltip, and the legend is decorative (`aria-hidden`).
 * The geometry comes from core `donutLayout`.
 */
export function DonutChartBase({
  title,
  hideTitle,
  height = 240,
  showValues,
  formatValue = formatNumber,
  className,
  ref,
  data,
  highlight,
  centerLabel,
  centerCaption,
  classes,
  maxSlices,
}: DonutChartBaseProps) {
  const [hover, setHover] = useState<(NonNullable<ChartTooltipState> & { index: number }) | null>(null);
  const args = { data, height, maxSlices, highlight, showValues, formatValue, centerLabel, centerCaption };
  const { table, legend: legendItems, highlightIndex } = donutLayout({ ...args, width: 0 });
  const swatchClass = classes.swatch ?? classes.mark;

  const legend = (
    <ul aria-hidden="true" className={classes.legend}>
      {legendItems.map((item, i) => (
        <li key={i} data-chart-legend="" className="flex items-center gap-1.5">
          <svg width={10} height={10} viewBox="0 0 10 10" aria-hidden="true" className="shrink-0">
            {classes.swatchShape === "circle" ? (
              <circle cx={5} cy={5} r={4} className={swatchClass(i, i === highlightIndex, highlightIndex)} />
            ) : (
              <rect x={1} y={1} width={8} height={8} className={swatchClass(i, i === highlightIndex, highlightIndex)} />
            )}
          </svg>
          <span>{item.label}</span>
          {item.value !== undefined && <span className={classes.valueLabel}>{item.value}</span>}
        </li>
      ))}
    </ul>
  );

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
        const layout = donutLayout({ ...args, width });
        return (
          <>
            {layout.track && <path data-chart-track="" className={classes.track} d={layout.track} />}
            {layout.slices.map((s) => (
              <path
                key={`s${s.index}`}
                data-chart-mark=""
                className={classes.mark(s.index, s.isHighlighted, highlightIndex)}
                d={s.d}
                onPointerEnter={() => setHover({ index: s.index, ...s.tooltip })}
                onPointerLeave={() => setHover((cur) => (cur?.index === s.index ? null : cur))}
              />
            ))}
            <text data-chart-centre="" className={classes.centre} x={layout.centre.x} y={layout.centre.y} textAnchor="middle" dominantBaseline="middle">
              {layout.centre.text}
            </text>
            {layout.centreCaption && (
              <text className={classes.centreCaption} x={layout.centreCaption.x} y={layout.centreCaption.y} textAnchor="middle" dominantBaseline="middle">
                {layout.centreCaption.text}
              </text>
            )}
          </>
        );
      }}
    </ChartFrame>
  );
}
