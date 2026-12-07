// The table's types live in core; the web keeps this module so its imports and the public type exports stay put.
export type { SortValue, TableColumn, TableSortDescriptor } from "@bauhaus/core";

export type TableBaseClasses = {
  wrapper: string;
  table: string;
  header: string;
  column: string;
  columnSortable: string;
  columnSorted: string;
  sortIcon: string;
  body: string;
  row: string;
  rowActionable: string;
  cell: string;
  rowHeaderCell: string;
  alignEnd: string;
  empty: string;
};
