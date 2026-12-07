import type { ChartDatum, CommonChartOwnProps } from "../types.ts";

export type BarChartOwnProps = CommonChartOwnProps & {
  /** One bar per `ChartDatum`, left to right. Negative values hang below the baseline. */
  data: ChartDatum[];
  /** Label of the bar to highlight (the first match). Its value is always printed. */
  highlight?: string;
};
