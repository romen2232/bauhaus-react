import { CalendarDate } from "@internationalized/date";
import { describe, expect, it } from "vitest";
import { stripDays } from "./strip-days.ts";

const base = { start: new CalendarDate(2026, 12, 29), days: 7, locale: "en-US" };

describe("stripDays", () => {
  it("crosses a year boundary", () => {
    const days = stripDays(base);
    expect(days.map((d) => d.iso)).toEqual(["2026-12-29", "2026-12-30", "2026-12-31", "2027-01-01", "2027-01-02", "2027-01-03", "2027-01-04"]);
    expect(days[3]?.day).toBe("1");
  });
  it("names each day in full and shortly", () => {
    const [first] = stripDays(base);
    expect(first?.weekday).toBe("Tue");
    expect(first?.fullLabel).toBe("Tuesday, December 29, 2026");
  });
  it("disables days outside minValue and maxValue", () => {
    const days = stripDays({ ...base, minValue: new CalendarDate(2026, 12, 31), maxValue: new CalendarDate(2027, 1, 2) });
    expect(days.map((d) => d.isDisabled)).toEqual([true, true, false, false, false, true, true]);
  });
  it("uses the locale for weekday names", () => {
    const days = stripDays({ ...base, start: new CalendarDate(2026, 12, 28), locale: "fr-FR" });
    expect(days[0]?.weekday).toBe("lun.");
  });
  it("has no days when days is 0", () => {
    expect(stripDays({ ...base, days: 0 })).toEqual([]);
  });
});
