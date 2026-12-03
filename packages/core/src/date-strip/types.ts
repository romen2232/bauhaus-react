import type { CalendarDate } from "@internationalized/date";
import type { Recipe } from "../recipe/types.ts";

export type DateStripOwnProps = {
  /** Accessible name of the radio group. */
  label: string;
  /** First day shown. */
  start: CalendarDate;
  /** Number of consecutive days shown. Default 7. */
  days?: number;
  /** Controlled selection; `null` means nothing selected. */
  value?: CalendarDate | null;
  defaultValue?: CalendarDate;
  onChange?: (date: CalendarDate) => void;
  minValue?: CalendarDate;
  maxValue?: CalendarDate;
  /** BCP 47 locale for weekday names and accessible labels. Default "en-US". */
  locale?: string;
};

/** One day of the strip. */
export type StripDay = {
  /** `YYYY-MM-DD`, the radio value. */
  iso: string;
  date: CalendarDate;
  /** Short weekday, in the locale. */
  weekday: string;
  /** Day of the month. */
  day: string;
  /** The full date, in the locale: the day's accessible name. */
  fullLabel: string;
  isDisabled: boolean;
};

/** What a date strip recipe returns. `day` reads `on.selected` and `on.disabled`. */
export type DateStripRecipe = Recipe<"root" | "day" | "weekday" | "number">;
