import { CalendarDate } from "@internationalized/date";
import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useDateStrip } from "./use-date-strip.ts";

const start = new CalendarDate(2026, 12, 28);

describe("useDateStrip", () => {
  it("selects a day and reports a CalendarDate", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useDateStrip({ label: "Day", start, onChange }));
    act(() => result.current.select("2026-12-30"));
    expect(result.current.value).toBe("2026-12-30");
    expect(onChange.mock.calls[0]?.[0].toString()).toBe("2026-12-30");
  });
  it("a controlled value outside the strip selects no day and does not crash", () => {
    const { result } = renderHook(() => useDateStrip({ label: "Day", start, value: start.add({ days: 30 }) }));
    expect(result.current.days.some((d) => d.iso === result.current.value)).toBe(false);
  });
  it("null clears a controlled selection", () => {
    const { result } = renderHook(() => useDateStrip({ label: "Day", start, value: null }));
    expect(result.current.value).toBeNull();
  });
});
