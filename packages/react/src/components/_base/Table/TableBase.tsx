"use client";
import { cellText, rowHeaderId, SORT_GLYPH, useTableSort } from "@bauhaus/core";
import type { TableColumn, TableLabelProps, TableOwnProps, TableRowActions } from "@bauhaus/core";
import { useMemo, useRef, type ReactNode, type Ref } from "react";
import { mergeProps, useFocusRing, useHover, useTable, useTableCell, useTableColumnHeader, useTableHeaderRow, useTableRow, useTableRowGroup } from "react-aria";
import type { Node } from "react-stately";
import { Cell, Column, Row, TableBody, TableHeader, useTableState, type TableState } from "react-stately/useTableState";
import { cn } from "../../../lib/cn.js";
import type { TableBaseClasses } from "./tableTypes.js";

export type { TableLabelProps, TableRowActions };

export type TableBaseOwnProps<T> = TableOwnProps<T> & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The scroll wrapper element. */
  ref?: Ref<HTMLDivElement>;
  classes: TableBaseClasses;
};

export type TableBaseProps<T> = TableBaseOwnProps<T> & TableLabelProps & TableRowActions<T>;

/** The shape every skin aliases (`Omit` would collapse the label union). */
export type TableSkinProps<T> = Omit<TableBaseOwnProps<T>, "classes"> & TableLabelProps & TableRowActions<T>;

// react-aria bundles its own react-stately, so its state and node types are a separate declaration of the same shape.
type AriaTableState = Parameters<typeof useTable>[1];
type AriaItemState = Parameters<typeof useTableCell>[1];
type AriaNode = Parameters<typeof useTableRow>[0]["node"];

const flag = (on: boolean) => (on ? "" : undefined);

type Ctx<T> = { state: TableState<T>; columns: TableColumn<T>[]; rowHeader: string | undefined; classes: TableBaseClasses; isActionable: boolean };

function ColumnHeader<T>({ node, ctx }: { node: Node<T>; ctx: Ctx<T> }) {
  const ref = useRef<HTMLTableCellElement>(null);
  const { columnHeaderProps } = useTableColumnHeader({ node: node as unknown as AriaNode }, ctx.state as unknown as AriaItemState, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  const column = ctx.columns.find((c) => c.id === String(node.key));
  const direction = ctx.state.sortDescriptor?.column === node.key ? ctx.state.sortDescriptor?.direction : undefined;
  const sortable = Boolean(node.props?.allowsSorting);
  return (
    <th {...mergeProps(columnHeaderProps, focusProps)} ref={ref} className={cn(ctx.classes.column, sortable && ctx.classes.columnSortable, column?.align === "end" && ctx.classes.alignEnd, direction && ctx.classes.columnSorted)} data-focus-visible={flag(isFocusVisible)}>
      {node.rendered}
      {sortable && (
        <span aria-hidden="true" className={ctx.classes.sortIcon}>
          {direction === "ascending" ? SORT_GLYPH.ascending : direction === "descending" ? SORT_GLYPH.descending : SORT_GLYPH.none}
        </span>
      )}
    </th>
  );
}

function BodyCell<T>({ node, ctx }: { node: Node<T>; ctx: Ctx<T> }) {
  const ref = useRef<HTMLTableCellElement>(null);
  const { gridCellProps } = useTableCell({ node: node as unknown as AriaNode }, ctx.state as unknown as AriaItemState, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  const column = ctx.columns.find((c) => c.id === String((node as unknown as { column?: { key: unknown } }).column?.key));
  const isHeader = column?.id === ctx.rowHeader;
  return (
    <td {...mergeProps(gridCellProps, focusProps)} ref={ref} className={cn(ctx.classes.cell, isHeader && ctx.classes.rowHeaderCell, column?.align === "end" && ctx.classes.alignEnd)} data-focus-visible={flag(isFocusVisible)}>
      {node.rendered}
    </td>
  );
}

function BodyRow<T>({ node, ctx }: { node: Node<T>; ctx: Ctx<T> }) {
  const ref = useRef<HTMLTableRowElement>(null);
  const { rowProps } = useTableRow({ node: node as unknown as AriaNode }, ctx.state as unknown as AriaItemState, ref);
  const { hoverProps, isHovered } = useHover({});
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <tr {...mergeProps(rowProps, hoverProps, focusProps)} ref={ref} className={cn(ctx.classes.row, ctx.isActionable && ctx.classes.rowActionable)} data-hovered={flag(isHovered)} data-focus-visible={flag(isFocusVisible)}>
      {[...ctx.state.collection.getChildren!(node.key)].map((cell) => (
        <BodyCell key={cell.key} node={cell as Node<T>} ctx={ctx} />
      ))}
    </tr>
  );
}

function HeaderRow<T>({ node, ctx }: { node: Node<T>; ctx: Ctx<T> }) {
  const ref = useRef<HTMLTableRowElement>(null);
  const { rowProps } = useTableHeaderRow({ node: node as unknown as AriaNode }, ctx.state as unknown as AriaItemState, ref);
  return (
    <tr {...rowProps} ref={ref}>
      {[...ctx.state.collection.getChildren!(node.key)].map((column) => (
        <ColumnHeader key={column.key} node={column as Node<T>} ctx={ctx} />
      ))}
    </tr>
  );
}

/** Internal: data-driven table on React Aria's table hooks over react-stately's dynamic collection. */
export function TableBase<T>({
  columns,
  rows,
  getRowId,
  emptyState,
  sortDescriptor,
  defaultSortDescriptor,
  onSortChange,
  getRowHref,
  onRowAction,
  className,
  ref,
  classes,
  ...labelProps
}: TableBaseProps<T>) {
  const sort = useTableSort({ columns, rows, sortDescriptor, defaultSortDescriptor, onSortChange });
  const isActionable = Boolean(getRowHref || onRowAction);
  const rowHeader = rowHeaderId(columns);

  const children = useMemo(
    () =>
      [
        <TableHeader key="header" columns={columns}>
          {(column: TableColumn<T>) => (
            <Column key={column.id} textValue={column.label} isRowHeader={column.id === rowHeader} allowsSorting={column.allowsSorting}>
              {column.label}
            </Column>
          )}
        </TableHeader>,
        <TableBody key="body" items={sort.rows.map((row) => ({ row, id: getRowId(row) }))}>
          {(item: { row: T; id: string }) => (
            <Row key={item.id} href={getRowHref?.(item.row)}>
              {(columnKey: unknown) => {
                const column = columns.find((c) => c.id === columnKey) as TableColumn<T>;
                // A cell key must differ from its column's key: the collection finds the element to focus by `data-key`.
                return <Cell key={`${item.id}:${column.id}`}>{(column.render ? column.render(item.row) : cellText(item.row[column.id])) as ReactNode}</Cell>;
              }}
            </Row>
          )}
        </TableBody>,
      ] as const,
    [columns, sort.rows, getRowId, getRowHref, rowHeader],
  );
  const state = useTableState<object>({
    children: children as never,
    selectionMode: "none",
    sortDescriptor: sort.descriptor ?? null,
    onSortChange: (next: { column: unknown; direction?: string }) => sort.setDescriptor({ column: String(next.column), direction: next.direction === "descending" ? "descending" : "ascending" }),
  } as never) as unknown as TableState<T>;
  const tableRef = useRef<HTMLTableElement>(null);
  const { gridProps } = useTable({ ...labelProps, onRowAction: onRowAction ? (key) => {
    const row = rows.find((candidate) => getRowId(candidate) === String(key));
    if (row !== undefined) onRowAction(row);
  } : undefined }, state as unknown as AriaTableState, tableRef);
  const { rowGroupProps: headGroup } = useTableRowGroup();
  const { rowGroupProps: bodyGroup } = useTableRowGroup();
  const ctx: Ctx<T> = { state, columns, rowHeader, classes, isActionable };
  const headerRows = [...state.collection.headerRows];
  const bodyRows = [...state.collection.body.childNodes];
  return (
    <div className={cn(classes.wrapper, className)} ref={ref}>
      <table {...gridProps} ref={tableRef} className={classes.table}>
        <thead {...headGroup} className={classes.header}>
          {headerRows.map((row) => (
            <HeaderRow key={row.key} node={row as Node<T>} ctx={ctx} />
          ))}
        </thead>
        <tbody {...bodyGroup} className={classes.body}>
          {bodyRows.map((row) => (
            <BodyRow key={row.key} node={row as Node<T>} ctx={ctx} />
          ))}
          {bodyRows.length === 0 && emptyState ? (
            <tr>
              <td colSpan={Math.max(columns.length, 1)}>
                <div className={classes.empty}>{emptyState}</div>
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
