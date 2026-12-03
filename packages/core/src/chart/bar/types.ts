import type { ChartDatum, CommonChartOwnProps } from "../types.ts";

export type BarChartOwnProps = CommonChartOwnProps & {
  data: ChartDatum[];
  /** Label of the bar to highlight (the first match). Its value is always printed. */
  highlight?: string;
};
