export type ChartDatum = { label: string; value: number };

export type ChartSeries = { id: string; label: string; data: ChartDatum[] };

/** Rows a chart exposes to assistive tech: a visually hidden table on web, a spoken summary on native. */
export type ChartTable = { headers: string[]; rows: string[][]; footer?: string[] };

export type CommonChartOwnProps = {
  title: string;
  hideTitle?: boolean;
  height?: number;
  showValues?: boolean;
  formatValue?: (n: number) => string;
};
