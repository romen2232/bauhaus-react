import type { ReactNode } from "react";
import type { Recipe } from "../recipe/types.ts";

export type SortValue = string | number | Date | null | undefined;

export type TableColumn<T> = {
  /** Field of the row this column shows. Also identifies the column in a sort descriptor. */
  id: keyof T & string;
  /** Header text. */
  label: string;
  /**
   * Horizontal alignment of the header and cells; use `end` for numbers.
   * @default "start"
   */
  align?: "start" | "end";
  /** Cells of this column name their row for screen readers. When no column sets it, the first column does. */
  isRowHeader?: boolean;
  /**
   * The header can be pressed to sort by this column.
   * @default false
   */
  allowsSorting?: boolean;
  /** Value used for sorting. Defaults to the row field. Return `null` or `undefined` to mark it missing. */
  sortValue?: (row: T) => SortValue;
  /** Custom cell content. Without it the field is shown as text: a `Date` in the locale format, `null` or `undefined` as an empty cell. */
  render?: (row: T) => ReactNode;
};

export type TableSortDescriptor = {
  /** `id` of the sorted column. */
  column: string;
  /** Sort order. */
  direction: "ascending" | "descending";
};

export type TableLabelProps =
  | {
      /** Accessible name of the table. Required unless `aria-labelledby` is given. */
      "aria-label": string;
      "aria-labelledby"?: string;
    }
  | {
      /** Id of the element that names the table, such as a visible heading. Required unless `aria-label` is given. */
      "aria-labelledby": string;
      "aria-label"?: string;
    };

/** A table has row links or a row action, never both. No selection. */
export type TableRowActions<T> =
  | {
      /** Makes each row a link to the address returned. Cannot be combined with `onRowAction`. */
      getRowHref?: (row: T) => string;
      onRowAction?: never;
    }
  | {
      /** Called with the row the user presses. Cannot be combined with `getRowHref`. */
      onRowAction?: (row: T) => void;
      getRowHref?: never;
    };

export type TableOwnProps<T> = {
  /** Column definitions, left to right. Each `TableColumn` reads one field of the row. */
  columns: TableColumn<T>[];
  /** The data, one object per row, in display order (see `sortDescriptor` for who sorts). */
  rows: T[];
  /** Stable, unique id per row. */
  getRowId: (row: T) => string;
  /** Shown inside the body when there are no rows. */
  emptyState?: ReactNode;
  /** Controlled sort. The table does not reorder `rows`: the consumer owns the order. */
  sortDescriptor?: TableSortDescriptor;
  /** Initial sort when uncontrolled. The table then sorts `rows` itself. */
  defaultSortDescriptor?: TableSortDescriptor;
  /** Called with the new sort when the user presses a sortable header. */
  onSortChange?: (descriptor: TableSortDescriptor) => void;
};

/** The shape every skin takes. */
export type TableProps<T> = TableOwnProps<T> & TableLabelProps & TableRowActions<T>;

/** What a table recipe returns. */
export type TableRecipe = Recipe<"wrapper" | "table" | "column" | "columnSorted" | "sortIcon" | "row" | "rowActionable" | "cell" | "rowHeaderCell" | "alignEnd" | "empty">;
