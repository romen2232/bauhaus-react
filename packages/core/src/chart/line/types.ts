import type { SvgMark } from "../svg-mark.ts";
import type { ChartDatum, ChartSeries, CommonChartOwnProps } from "../types.ts";

export type LineChartOwnProps = CommonChartOwnProps &
  (
    | {
        /** Points of a single line, left to right. Give `data` or `series`, never both. */
        data: ChartDatum[];
        series?: never;
      }
    | {
        /** Several lines, each a `ChartSeries`; only the first three are drawn. Give `series` or `data`, never both. */
        series: ChartSeries[];
        data?: never;
      }
  ) & {
    /** Label of the point to highlight on the first series. Its value is always printed. */
    highlight?: string;
  };

/** What a look decides about the lines: one mark per series, an optional casing, and the points. */
export type LineMarks = {
  line: (seriesIndex: number) => SvgMark;
  /** Drawn under every line; null for none. */
  casing: SvgMark | null;
  point: (seriesIndex: number, isHighlighted: boolean) => SvgMark;
};
