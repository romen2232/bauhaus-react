import type { TableColumn } from "./types.ts";

export const SORT_GLYPH = { ascending: "↑", descending: "↓", none: "↕" } as const;

/** Native minimum column width, in px. */
export const TABLE_MIN_COL_W = 120;

/** The column whose cells name their row: the explicit `isRowHeader`, else the first. */
export const rowHeaderId = <T>(columns: TableColumn<T>[]): (keyof T & string) | undefined => (columns.find((c) => c.isRowHeader) ?? columns[0])?.id;

/** A cell's text when it has no `render`. A `Date` shows as a locale date. */
export function cellText(value: unknown): string {
  if (value === null || value === undefined) return "";
  if (value instanceof Date) return value.toLocaleDateString();
  return String(value);
}
