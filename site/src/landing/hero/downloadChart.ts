/** Shapes the daily download history into the series the library's line charts take. */
import type { ChartSeries } from "bauhaus-react";
import { PACKAGES, type DailyDownloads, type DownloadHistory } from "./npmDownloads";

export type DownloadChart = { title: string; series: ChartSeries[] };

// A month of daily points still reads; anything longer is summed per week.
const MAX_DAILY_POINTS = 31;
const DAY_MS = 86_400_000;
// npm lists the newest days as 0 until it has counted them; drawn, they would look like a collapse.
const PENDING_DAYS = 2;

const formatDay = (time: number, withYear: boolean) =>
  new Date(time).toLocaleDateString("en-US", { month: "short", day: "numeric", year: withYear ? "numeric" : undefined, timeZone: "UTC" });

/** `null` when no package has history: there is nothing honest to draw. */
export function downloadChart(history: DownloadHistory): DownloadChart | null {
  const available = PACKAGES.flatMap((name) => (history[name] ? [{ name, days: history[name] }] : []));
  if (available.length === 0) return null;

  const times = available.flatMap((p) => p.days.map((d) => Date.parse(d.day)));
  const first = Math.min(...times);
  let last = Math.max(...times);
  const uncounted = (time: number) => available.every((p) => p.days.every((d) => Date.parse(d.day) !== time || d.downloads === 0));
  for (let i = 0; i < PENDING_DAYS && last > first && uncounted(last); i++) last -= DAY_MS;
  const size = (last - first) / DAY_MS + 1 > MAX_DAILY_POINTS ? 7 : 1;
  // Buckets are counted back from the latest day, so the newest one is always a whole week.
  const bucketStart = (time: number) => Math.max(first, last - (Math.floor((last - time) / (size * DAY_MS)) + 1) * size * DAY_MS + DAY_MS);
  // Series are aligned by label, so labels must stay unique across years.
  const withYear = new Date(first).getUTCFullYear() !== new Date(last).getUTCFullYear();

  const points = (days: DailyDownloads[]) => {
    const sums = new Map<number, number>();
    for (const { day, downloads } of days) {
      if (Date.parse(day) > last) continue;
      const start = bucketStart(Date.parse(day));
      sums.set(start, (sums.get(start) ?? 0) + downloads);
    }
    return [...sums].map(([start, value]) => ({ label: formatDay(start, withYear), value }));
  };

  const only = available.length === 1 ? ` of ${available[0]!.name}` : "";
  return {
    title: `Downloads per ${size === 1 ? "day" : "week"}${only}`,
    series: available.map(({ name, days }) => ({ id: name, label: name, data: points(days) })),
  };
}
