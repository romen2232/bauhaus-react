import { DateFormatter, type CalendarDate } from "@internationalized/date";
import type { StripDay } from "./types.ts";

/** The days of a strip, formatted for the locale. Out-of-range days are disabled. */
export function stripDays(p: { start: CalendarDate; days: number; minValue?: CalendarDate; maxValue?: CalendarDate; locale: string }): StripDay[] {
  // Format in UTC so the shown day never shifts with the viewer's time zone.
  const short = new DateFormatter(p.locale, { weekday: "short", timeZone: "UTC" });
  const full = new DateFormatter(p.locale, { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const outOfRange = (date: CalendarDate) =>
    (p.minValue !== undefined && date.compare(p.minValue) < 0) || (p.maxValue !== undefined && date.compare(p.maxValue) > 0);
  return Array.from({ length: Math.max(0, p.days) }, (_, i) => {
    const date = p.start.add({ days: i });
    const asDate = date.toDate("UTC");
    return {
      iso: date.toString(),
      date,
      weekday: short.format(asDate),
      day: String(date.day),
      fullLabel: full.format(asDate),
      isDisabled: outOfRange(date),
    };
  });
}
