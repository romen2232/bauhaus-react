import { parseDate } from "@internationalized/date";
import { useRadioGroup } from "../radio-group/use-radio-group.ts";
import { stripDays } from "./strip-days.ts";
import type { DateStripOwnProps } from "./types.ts";

/** A strip of consecutive days and its single selection: `stripDays` plus the radio group over ISO strings. */
export function useDateStrip(p: DateStripOwnProps) {
  const days = stripDays({ start: p.start, days: p.days ?? 7, minValue: p.minValue, maxValue: p.maxValue, locale: p.locale ?? "en-US" });
  const group = useRadioGroup({
    value: p.value === undefined ? undefined : (p.value?.toString() ?? (null as unknown as undefined)),
    defaultValue: p.defaultValue?.toString(),
    onChange: p.onChange ? (iso) => p.onChange?.(parseDate(iso)) : undefined,
    orientation: "horizontal",
  });
  return { days, state: group.state, value: group.value, select: group.select };
}
