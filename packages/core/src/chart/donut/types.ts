import type { SvgMark } from "../svg-mark.ts";
import type { ChartDatum, CommonChartOwnProps } from "../types.ts";

export type DonutChartOwnProps = CommonChartOwnProps & {
  /** One slice per `ChartDatum`, clockwise. Negative values count as 0; beyond the look's limit (6, Swiss 3) the smallest are grouped into "Other". */
  data: ChartDatum[];
  /** Label of the slice to highlight (the first match among the slices drawn). */
  highlight?: string;
  /** Replaces the centre numeral, which defaults to the total. */
  centerLabel?: string;
  /** A small line under the centre numeral. */
  centerCaption?: string;
};

/** `highlightIndex` is the highlighted slice (-1 for none), for looks whose colours depend on it. */
export type SliceMark = (index: number, isHighlighted: boolean, highlightIndex: number) => SvgMark;

export type DonutMarks = {
  slice: SliceMark;
  /** A legend swatch; the slice mark unless a look needs another. */
  swatch: SliceMark;
  /** The empty ring drawn when the total is 0. */
  track: SvgMark;
};
