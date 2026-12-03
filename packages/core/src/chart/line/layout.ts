import { estimateTextWidth, formatNumber, labelStride, linePath, linearScale, niceTicks } from "../math.ts";
import type { ChartLabel, HitArea, Segment } from "../layout-types.ts";
import type { ChartDatum, ChartSeries, ChartTable } from "../types.ts";

export const MAX_SERIES = 3;

export type LineLayout = {
  ticks: ChartLabel[];
  grid: Segment[];
  baseline: Segment;
  lines: { seriesIndex: number; d: string }[];
  points: { seriesIndex: number; cx: number; cy: number; isHighlighted: boolean }[];
  categories: ChartLabel[];
  valueLabels: ChartLabel[];
  hits: HitArea[];
  table: ChartTable;
};

const TOP = 16;
const BOTTOM = 24;
const RIGHT = 12;
const TICK_SIZE = 11;
const CATEGORY_SIZE = 12;

const round = (n: number) => +n.toFixed(2);

/** The series a line chart draws: `data` becomes one series called "Value"; at most three are kept. */
export function lineSeries({ data, series }: { data?: ChartDatum[]; series?: ChartSeries[] }): ChartSeries[] {
  return (series ?? [{ id: "data", label: "Value", data: data ?? [] }]).slice(0, MAX_SERIES);
}

/**
 * Line chart geometry. The value axis does not force zero. Only finite values are drawn, so no
 * number in the layout is ever NaN.
 */
export function lineLayout({
  series,
  width,
  height,
  highlight,
  showValues,
  formatValue = formatNumber,
}: {
  series: ChartSeries[];
  width: number;
  height: number;
  highlight?: string;
  showValues?: boolean;
  formatValue?: (n: number) => string;
}): LineLayout {
  const all = series.slice(0, MAX_SERIES);

  // Categories: labels of the first series, then labels only seen later, in order of first appearance.
  const categories: string[] = [];
  for (const s of all) for (const d of s.data) if (!categories.includes(d.label)) categories.push(d.label);

  // lookup[s][c] is undefined when the series has no point for the category.
  const lookup = all.map((s) => categories.map((c) => s.data.find((d) => d.label === c)?.value));
  const finite = (v: number | undefined): v is number => v !== undefined && Number.isFinite(v);
  const display = (v: number | undefined) => (v === undefined || !Number.isFinite(v) ? "—" : formatValue(v));

  const finiteValues = lookup.flat().filter(finite);
  const ticks = niceTicks(Math.min(...finiteValues), Math.max(...finiteValues));
  const tickLabels = ticks.map((t) => formatValue(t));
  const highlightIndex = highlight === undefined ? -1 : categories.indexOf(highlight);

  const widest = Math.max(0, ...tickLabels.map((t) => estimateTextWidth(t, TICK_SIZE)));
  const left = Math.ceil(widest) + 12;
  const plotW = Math.max(0, width - left - RIGHT);
  const plotH = Math.max(0, height - TOP - BOTTOM);
  const y = linearScale([ticks[0]!, ticks[ticks.length - 1]!], [TOP + plotH, TOP]);
  const step = categories.length > 0 ? plotW / categories.length : 0;
  const cx = (i: number) => left + step * i + step / 2;
  const longest = Math.max(0, ...categories.map((c) => c.length));
  const stride = labelStride(step, estimateTextWidth("x".repeat(longest), CATEGORY_SIZE));
  const bottom = TOP + plotH;

  const drawn = lookup.map((vals) => vals.flatMap((v, ci) => (finite(v) ? [{ ci, x: round(cx(ci)), y: round(y(v)), v }] : [])));

  return {
    ticks: ticks.map((t, i) => ({ x: left - 6, y: round(y(t)), text: tickLabels[i]!, anchor: "end", middle: true })),
    grid: ticks.map((t) => ({ x1: left, x2: left + plotW, y1: round(y(t)), y2: round(y(t)) })),
    baseline: { x1: left, x2: left + plotW, y1: round(bottom), y2: round(bottom) },
    lines: drawn.flatMap((pts, si) => (pts.length < 2 ? [] : [{ seriesIndex: si, d: linePath(pts) }])),
    points: drawn.flatMap((pts, si) =>
      pts.map((p) => ({ seriesIndex: si, cx: p.x, cy: p.y, isHighlighted: si === 0 && p.ci === highlightIndex })),
    ),
    categories: categories.flatMap((c, ci) =>
      ci % stride === 0 ? [{ x: round(cx(ci)), y: height - 6, text: c, anchor: "middle" as const }] : [],
    ),
    valueLabels: drawn.flatMap((pts, si) =>
      pts.flatMap((p) =>
        !showValues && !(si === 0 && p.ci === highlightIndex) ? [] : [{ x: p.x, y: round(p.y - 10), text: display(p.v), anchor: "middle" as const }],
      ),
    ),
    hits: categories.map((c, ci) => {
      const ys = drawn.flatMap((pts) => pts.filter((p) => p.ci === ci).map((p) => p.y));
      const text =
        all.length === 1
          ? `${c}: ${display(lookup[0]![ci])}`
          : `${c}: ${all.map((s, si) => `${s.label} ${display(lookup[si]![ci])}`).join(", ")}`;
      return {
        index: ci,
        x: round(left + ci * step),
        y: TOP,
        width: round(step),
        height: round(plotH),
        tooltip: { x: round(cx(ci)), y: round((ys.length > 0 ? Math.min(...ys) : bottom) - 10), text },
      };
    }),
    table: {
      headers: ["Label", ...all.map((s) => s.label)],
      rows: categories.map((c, ci) => [c, ...all.map((_, si) => display(lookup[si]![ci]))]),
    },
  };
}
