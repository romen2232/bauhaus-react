import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type SortValue = string | number | Date | null | undefined;

export type TableColumn<T> = {
  id: keyof T & string;
  label: string;
  align?: "start" | "end";
  isRowHeader?: boolean;
  allowsSorting?: boolean;
  /** Value used for sorting. Defaults to the row field. Return `null` or `undefined` to mark it missing. */
  sortValue?: (row: T) => SortValue;
  render?: (row: T) => ReactNode;
};

export type TableSortDescriptor = {
  column: string;
  direction: "ascending" | "descending";
};

export type TableLabelProps =
  | { "aria-label": string; "aria-labelledby"?: string }
  | { "aria-labelledby": string; "aria-label"?: string };

/** A table has row links or a row action, never both. No selection. */
export type TableRowActions<T> =
  | { getRowHref?: (row: T) => string; onRowAction?: never }
  | { onRowAction?: (row: T) => void; getRowHref?: never };

export type TableOwnProps<T> = {
  columns: TableColumn<T>[];
  rows: T[];
  /** Stable, unique id per row. */
  getRowId: (row: T) => string;
  /** Shown inside the body when there are no rows. */
  emptyState?: ReactNode;
  /** Controlled sort. The table does not reorder `rows`: the consumer owns the order. */
  sortDescriptor?: TableSortDescriptor;
  /** Initial sort when uncontrolled. The table then sorts `rows` itself. */
  defaultSortDescriptor?: TableSortDescriptor;
  onSortChange?: (descriptor: TableSortDescriptor) => void;
};

/** The shape every skin takes. */
export type TableProps<T> = TableOwnProps<T> & TableLabelProps & TableRowActions<T>;

/** What a table recipe returns. */
export type TableRecipe = Recipe<"wrapper" | "table" | "column" | "columnSorted" | "sortIcon" | "row" | "rowActionable" | "cell" | "rowHeaderCell" | "alignEnd" | "empty">;
