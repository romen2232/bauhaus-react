import type { SvgMark } from "../svg-mark.ts";
import type { ChartDatum, CommonChartOwnProps } from "../types.ts";

export type SparklineOwnProps = Pick<CommonChartOwnProps, "title" | "hideTitle" | "height" | "formatValue"> & {
  data: ChartDatum[];
  /** Label of the point that carries the dot. Defaults to the last point. */
  highlight?: string;
};

export type SparklineMarks = {
  line: SvgMark;
  /** Drawn under the line; null for none. */
  casing: SvgMark | null;
  dot: (isHighlighted: boolean) => SvgMark;
};
