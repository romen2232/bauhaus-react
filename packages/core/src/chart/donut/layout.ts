import { arcPath, formatNumber, groupSlices, pieAngles, polarPoint } from "../math.ts";
import type { ChartLabel } from "../layout-types.ts";
import type { ChartDatum, ChartTable } from "../types.ts";

export { DONUT_MAX_SLICES } from "./looks.ts";

export type DonutLayout = {
  /** Path of the empty ring, drawn when the total is 0. */
  track: string | null;
  slices: { index: number; d: string; isHighlighted: boolean; tooltip: { x: number; y: number; text: string } }[];
  highlightIndex: number;
  centre: ChartLabel;
  centreCaption: ChartLabel | null;
  legend: { label: string; value?: string }[];
  table: ChartTable;
};

const INNER_RATIO = 0.62;
const MARGIN = 4;

const round = (n: number) => +n.toFixed(2);

/**
 * Donut geometry. Negative and non-finite values count as 0 and slices beyond `maxSlices` are grouped
 * into "Other"; the table lists exactly the slices drawn.
 */
export function donutLayout({
  data,
  width,
  height,
  maxSlices,
  highlight,
  showValues,
  formatValue = formatNumber,
  centerLabel,
  centerCaption,
}: {
  data: ChartDatum[];
  width: number;
  height: number;
  maxSlices: number;
  highlight?: string;
  showValues?: boolean;
  formatValue?: (n: number) => string;
  centerLabel?: string;
  centerCaption?: string;
}): DonutLayout {
  const invalid = new Set<ChartDatum>();
  const cleaned = data.map((d) => {
    const item = { label: d.label, value: Number.isFinite(d.value) && d.value > 0 ? d.value : 0 };
    if (!Number.isFinite(d.value)) invalid.add(item);
    return item;
  });
  const slices = groupSlices(cleaned, maxSlices);
  const display = (s: ChartDatum) => (invalid.has(s) ? "—" : formatValue(s.value));
  const total = slices.reduce((sum, s) => sum + s.value, 0);
  const angles = pieAngles(slices.map((s) => s.value));
  const highlightIndex = highlight === undefined ? -1 : slices.findIndex((s) => s.label === highlight);

  const cx = width / 2;
  const cy = height / 2;
  const outer = Math.max(0, Math.min(width, height) / 2 - MARGIN);
  const inner = outer * INNER_RATIO;

  return {
    track: total === 0 ? arcPath(round(cx), round(cy), outer, inner, 0, 360) : null,
    slices: slices.flatMap((s, i) => {
      const { start, end } = angles[i]!;
      if (end - start <= 0) return [];
      const mid = polarPoint(cx, cy, outer, (start + end) / 2);
      return [
        {
          index: i,
          d: arcPath(round(cx), round(cy), outer, inner, start, end),
          isHighlighted: i === highlightIndex,
          tooltip: { x: round(mid.x), y: round(mid.y - 6), text: `${s.label}: ${display(s)}` },
        },
      ];
    }),
    highlightIndex,
    centre: { x: round(cx), y: round(centerCaption ? cy - 6 : cy), text: centerLabel ?? formatValue(total), anchor: "middle", middle: true },
    centreCaption: centerCaption ? { x: round(cx), y: round(cy + 18), text: centerCaption, anchor: "middle", middle: true } : null,
    legend: slices.map((s) => (showValues ? { label: s.label, value: display(s) } : { label: s.label })),
    table: {
      headers: ["Label", "Value"],
      rows: slices.map((s) => [s.label, display(s)]),
      footer: ["Total", formatValue(total)],
    },
  };
}
