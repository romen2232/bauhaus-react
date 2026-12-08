/** Shapes the daily download history into the series the library's line charts take. */
import type { ChartSeries } from "bauhaus-react";
import { PACKAGES, type DailyDownloads, type DownloadHistory } from "./npmDownloads";

export type DownloadChart = { title: string; series: ChartSeries[] };

// Few enough points that the line stays readable on a phone: days for a month, then weeks for half a year, then months.
const MAX_DAILY_SPAN = 31;
const MAX_WEEKLY_SPAN = 26 * 7;
const DAY_MS = 86_400_000;
// npm lists the newest days as 0 until it has counted them; drawn, they would look like a collapse.
const PENDING_DAYS = 2;

type Unit = "day" | "week" | "month";

const formatDay = (time: number, options: Intl.DateTimeFormatOptions) =>
  new Date(time).toLocaleDateString("en-US", { ...options, timeZone: "UTC" });

// Series are aligned by label, so labels must be unique: days and weeks never span a year, months carry it.
const LABEL: Record<Unit, (start: number) => string> = {
  day: (start) => formatDay(start, { month: "short", day: "numeric" }),
  week: (start) => `Week of ${LABEL.day(start)}`,
  month: (start) => formatDay(start, { month: "short", year: "numeric" }),
};

/** The first and last day of the bucket holding `time`. Weeks are counted back from `last`. */
function bucketOf(unit: Unit, time: number, last: number): [start: number, end: number] {
  if (unit === "day") return [time, time];
  if (unit === "week") {
    const end = last - Math.floor((last - time) / (7 * DAY_MS)) * 7 * DAY_MS;
    return [end - 6 * DAY_MS, end];
  }
  const date = new Date(time);
  return [Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), 1), Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + 1, 0)];
}

/** `null` when no package has history: there is nothing honest to draw. */
export function downloadChart(history: DownloadHistory): DownloadChart | null {
  const available = PACKAGES.flatMap((name) => (history[name] ? [{ name, days: history[name] }] : []));
  if (available.length === 0) return null;

  const times = available.map((p) => p.days.map((d) => Date.parse(d.day)));
  const first = Math.min(...times.flat());
  // The last day every package has: a cached history can be a day older than a fresh one.
  let last = Math.min(...times.map((t) => Math.max(...t)));
  const uncounted = (time: number) => available.every((p) => p.days.every((d) => Date.parse(d.day) !== time || d.downloads === 0));
  for (let i = 0; i < PENDING_DAYS && last > first && uncounted(last); i++) last -= DAY_MS;

  const span = (last - first) / DAY_MS + 1;
  const unit: Unit = span <= MAX_DAILY_SPAN ? "day" : span <= MAX_WEEKLY_SPAN ? "week" : "month";

  const points = (days: DailyDownloads[]) => {
    const sums = new Map<number, number>();
    for (const { day, downloads } of days) {
      const [start, end] = bucketOf(unit, Date.parse(day), last);
      // A bucket cut off at either end would read as a drop, so only whole ones are drawn.
      if (start < first || end > last) continue;
      sums.set(start, (sums.get(start) ?? 0) + downloads);
    }
    return [...sums].map(([start, value]) => ({ label: LABEL[unit](start), value }));
  };

  const only = available.length === 1 ? ` of ${available[0]!.name}` : "";
  return {
    title: `Downloads per ${unit}${only}`,
    series: available.map(({ name, days }) => ({ id: name, label: name, data: points(days) })),
  };
}
