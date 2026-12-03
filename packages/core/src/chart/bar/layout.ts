import { bandLayout, estimateTextWidth, formatNumber, labelStride, linearScale, niceTicks } from "../math.ts";
import type { ChartDatum, ChartTable } from "../types.ts";
import type { ChartLabel, HitArea, Segment } from "../layout-types.ts";

export type BarLayout = {
  ticks: ChartLabel[];
  grid: Segment[];
  baseline: Segment;
  bars: { index: number; x: number; y: number; width: number; height: number; isHighlighted: boolean }[];
  categories: ChartLabel[];
  valueLabels: ChartLabel[];
  hits: HitArea[];
  table: ChartTable;
};

const TOP = 16;
const BOTTOM = 24;
const RIGHT = 8;
const TICK_SIZE = 11;
const CATEGORY_SIZE = 12;

const round = (n: number) => +n.toFixed(2);

/**
 * Vertical bar chart geometry. The value axis always includes zero and negative bars hang below the
 * baseline. Pure: the web and native renderers draw the same object. Every number is finite.
 */
export function barLayout({
  data,
  width,
  height,
  highlight,
  showValues,
  formatValue = formatNumber,
}: {
  data: ChartDatum[];
  width: number;
  height: number;
  highlight?: string;
  showValues?: boolean;
  formatValue?: (n: number) => string;
}): BarLayout {
  const values = data.map((d) => (Number.isFinite(d.value) ? d.value : 0));
  const display = (i: number) => (Number.isFinite(data[i]!.value) ? formatValue(data[i]!.value) : "—");
  const ticks = niceTicks(Math.min(0, ...values), Math.max(0, ...values));
  const tickLabels = ticks.map((t) => formatValue(t));
  const highlightIndex = highlight === undefined ? -1 : data.findIndex((d) => d.label === highlight);

  const widest = Math.max(0, ...tickLabels.map((t) => estimateTextWidth(t, TICK_SIZE)));
  const left = Math.ceil(widest) + 12;
  const plotW = Math.max(0, width - left - RIGHT);
  const plotH = Math.max(0, height - TOP - BOTTOM);
  const [dMin, dMax] = [ticks[0]!, ticks[ticks.length - 1]!];
  const y = linearScale([dMin, dMax], [TOP + plotH, TOP]);
  const zero = y(0);
  const bands = bandLayout(data.length, plotW);
  const step = data.length > 0 ? plotW / data.length : 0;
  const longest = Math.max(0, ...data.map((d) => d.label.length));
  const stride = labelStride(step, estimateTextWidth("x".repeat(longest), CATEGORY_SIZE));

  return {
    ticks: ticks.map((t, i) => ({ x: left - 6, y: round(y(t)), text: tickLabels[i]!, anchor: "end", middle: true })),
    grid: ticks.map((t) => ({ x1: left, x2: left + plotW, y1: round(y(t)), y2: round(y(t)) })),
    baseline: { x1: left, x2: left + plotW, y1: round(zero), y2: round(zero) },
    bars: bands.map((b, i) => ({
      index: i,
      x: round(left + b.x),
      y: round(Math.min(y(values[i]!), zero)),
      width: round(b.width),
      height: round(Math.abs(zero - y(values[i]!))),
      isHighlighted: i === highlightIndex,
    })),
    categories: bands.flatMap((b, i) =>
      i % stride === 0 ? [{ x: round(left + b.x + b.width / 2), y: height - 6, text: data[i]!.label, anchor: "middle" as const }] : [],
    ),
    valueLabels: bands.flatMap((b, i) => {
      if (!showValues && i !== highlightIndex) return [];
      const v = values[i]!;
      const labelY = v >= 0 ? y(v) - 4 : y(v) + 12;
      return [{ x: round(left + b.x + b.width / 2), y: round(labelY), text: display(i), anchor: "middle" as const }];
    }),
    hits: data.map((_, i) => ({
      index: i,
      x: round(left + i * step),
      y: TOP,
      width: round(step),
      height: round(plotH),
      tooltip: {
        x: round(left + (bands[i]!.x + bands[i]!.width / 2)),
        y: round(Math.min(y(values[i]!), zero) - 6),
        text: `${data[i]!.label}: ${display(i)}`,
      },
    })),
    table: { headers: ["Label", "Value"], rows: data.map((d, i) => [d.label, display(i)]) },
  };
}
