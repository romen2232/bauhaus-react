export type ChartDatum = {
  /** Category name, shown on the axis or legend. `highlight` matches against it. */
  label: string;
  /** The number plotted. A non-finite value (`NaN`) is listed as "—". */
  value: number;
};

export type ChartSeries = {
  /** Unique key of the series. */
  id: string;
  /** Name shown in the legend and the data table. */
  label: string;
  /** The points. Series are aligned by `label`, so they may cover different categories. */
  data: ChartDatum[];
};

/** Rows a chart exposes to assistive tech: a visually hidden table on web, a spoken summary on native. */
export type ChartTable = { headers: string[]; rows: string[][]; footer?: string[] };

export type CommonChartOwnProps = {
  /** Names the figure. Shown as a caption unless `hideTitle`. */
  title: string;
  /**
   * Hides the caption visually; screen readers still get it.
   * @default false
   */
  hideTitle?: boolean;
  /** Height of the plot in px; the width follows the container. */
  height?: number;
  /**
   * Print every value (donuts print them in the legend). Without it, bar and line charts print only the highlighted value.
   * @default false
   */
  showValues?: boolean;
  /**
   * Turns a value into the text used on axes, labels, tooltips and the accessible data. The default rounds to two decimals.
   * @default formatNumber
   */
  formatValue?: (n: number) => string;
};
