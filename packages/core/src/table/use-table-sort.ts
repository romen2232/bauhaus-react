import { useMemo } from "react";
import { useControlledState } from "react-stately/useControlledState";
import { sortRows } from "./sort-rows.ts";
import type { TableColumn, TableOwnProps, TableSortDescriptor } from "./types.ts";

/**
 * The sort of a table, controlled or not. Uncontrolled, `rows` come back sorted; controlled, they keep the consumer's
 * order. A descriptor naming an unknown column degrades to unsorted. `toggle` goes ascending, then descending, then ascending.
 */
export function useTableSort<T>({ columns, rows, sortDescriptor, defaultSortDescriptor, onSortChange }: Pick<TableOwnProps<T>, "columns" | "rows" | "sortDescriptor" | "defaultSortDescriptor" | "onSortChange">) {
  const isControlled = sortDescriptor !== undefined;
  const [requested, setRequested] = useControlledState<TableSortDescriptor | undefined>(sortDescriptor as TableSortDescriptor, defaultSortDescriptor, onSortChange as (v: TableSortDescriptor | undefined) => void);
  const sortColumn: TableColumn<T> | undefined = requested ? columns.find((c) => c.id === requested.column) : undefined;
  const descriptor = requested && sortColumn ? requested : undefined;
  const sorted = useMemo(() => (isControlled || !descriptor ? rows : sortRows(rows, sortColumn, descriptor.direction)), [isControlled, rows, sortColumn, descriptor]);
  const toggle = (columnId: string) => {
    const same = descriptor?.column === columnId;
    setRequested({ column: columnId, direction: same && descriptor?.direction === "ascending" ? "descending" : "ascending" });
  };
  return { descriptor, rows: sorted, toggle, setDescriptor: (d: TableSortDescriptor) => setRequested(d) };
}
