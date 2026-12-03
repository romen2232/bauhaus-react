import { formatNumber, linePath, linearScale } from "../math.ts";
import type { ChartDatum, ChartTable } from "../types.ts";

export const SPARKLINE_DEFAULT_HEIGHT = 32;

export type SparklineLayout = {
  /** The line, or null with fewer than two finite points. */
  d: string | null;
  /** The dot on the highlighted (default: last) point, or null when that point is not finite. */
  dot: { cx: number; cy: number } | null;
  table: ChartTable;
};

/** Keeps the line and the dot inside the SVG (dot radius plus its outline). */
const PAD = 4;

const round = (n: number) => +n.toFixed(2);

/** A compact trend line: no axes, tooltip or hit areas. Flat data sits on the vertical middle. */
export function sparklineLayout({
  data,
  width,
  height,
  highlight,
  formatValue = formatNumber,
}: {
  data: ChartDatum[];
  width: number;
  height: number;
  highlight?: string;
  formatValue?: (n: number) => string;
}): SparklineLayout {
  const display = (v: number) => (Number.isFinite(v) ? formatValue(v) : "—");
  const found = highlight === undefined ? -1 : data.findIndex((d) => d.label === highlight);
  const dotIndex = found >= 0 ? found : data.length - 1;

  const finite = data.flatMap((d, i) => (Number.isFinite(d.value) ? [{ i, v: d.value }] : []));
  const values = finite.map((p) => p.v);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const plotW = Math.max(0, width - PAD * 2);
  const y = min === max ? () => height / 2 : linearScale([min, max], [height - PAD, PAD]);
  const x = (i: number) => (data.length > 1 ? PAD + (plotW * i) / (data.length - 1) : width / 2);
  const pts = finite.map((p) => ({ i: p.i, x: round(x(p.i)), y: round(y(p.v)) }));
  const dot = pts.find((p) => p.i === dotIndex);

  return {
    d: pts.length > 1 ? linePath(pts) : null,
    dot: dot ? { cx: dot.x, cy: dot.y } : null,
    table: { headers: ["Label", "Value"], rows: data.map((d) => [d.label, display(d.value)]) },
  };
}
