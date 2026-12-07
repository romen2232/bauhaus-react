import { cellText, rowHeaderId, SORT_GLYPH, TABLE_MIN_COL_W, useTableSort } from "@bauhaus/core";
import type { TableColumn, TableLabelProps, TableOwnProps, TableRecipe, TableRowActions } from "@bauhaus/core";
import { useState, type ReactNode } from "react";
import { Pressable, ScrollView, Text, View, type TextStyle } from "react-native";
import { Ground } from "../../../lib/ground";
import { toStyle, type SlotState } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

export type TableBaseProps<T> = TableOwnProps<T> &
  TableLabelProps &
  TableRowActions<T> &
  NativeViewExtras & {
    recipe: TableRecipe;
    /** The horizontal scroll wrapper. */
    ref?: ViewRef;
  };

const rest: SlotState = { pressed: false, reducedMotion: false };

type RowProps<T> = {
  recipe: TableRecipe;
  columns: TableColumn<T>[];
  row: T;
  index: number;
  count: number;
  rowHeader: string | undefined;
  inherit: TextStyle["color"];
  href: string | undefined;
  onAction: (() => void) | undefined;
  testID?: string;
};

function BodyRow<T>({ recipe, columns, row, index, count, rowHeader, inherit, href, onAction, testID }: RowProps<T>) {
  const [pressed, setPressed] = useState(false);
  const actionable = href !== undefined || onAction !== undefined;
  const press = useLinkPress({ href, onPress: onAction });
  const state: SlotState = { pressed: actionable && pressed, reducedMotion: false, odd: index % 2 === 0, last: index === count - 1 };
  const row$ = toStyle(actionable ? { ...recipe.row, hover: recipe.rowActionable.hover } : recipe.row, state);
  // "<column>: <text>" per cell, string cells only: what a screen reader says for the row.
  const spoken = columns
    .map((c) => ({ label: c.label, value: c.render ? undefined : cellText(row[c.id]) }))
    .filter((c) => c.value !== undefined)
    .map((c) => `${c.label}: ${c.value}`)
    .join(", ");
  const cells = columns.map((column) => {
    const cell = toStyle(recipe.cell, state);
    const header = column.id === rowHeader ? toStyle(recipe.rowHeaderCell, state) : undefined;
    const end = column.align === "end" ? toStyle(recipe.alignEnd, state) : undefined;
    const text = [{ color: row$.label.color ?? inherit }, cell.label, header?.label, end?.label];
    return (
      <View key={column.id} style={[cell.container, { flex: 1, minWidth: TABLE_MIN_COL_W }]}>
        {labelChildren(column.render ? column.render(row) : cellText(row[column.id]), text)}
      </View>
    );
  });
  const common = { testID, accessibilityLabel: spoken || undefined, style: [row$.container, { flexDirection: "row" as const }] };
  if (actionable) {
    return (
      <Pressable {...common} accessibilityRole={href !== undefined ? "link" : "button"} onPress={press} onPressIn={() => setPressed(true)} onPressOut={() => setPressed(false)}>
        {cells}
      </Pressable>
    );
  }
  return (
    <View {...common} role="row" accessible={spoken !== ""}>
      {cells}
    </View>
  );
}

/**
 * Internal: a data-driven table. A horizontal `ScrollView` holds a header row of `columnheader`s (a sortable one is a
 * `button` whose value says how it is sorted) and one `row` per record, read out as "label: value". Columns are at least
 * 120 px wide and rows are mapped, not virtualised: tables here are small. `ref` is the scroll wrapper.
 */
export function TableBase<T>({ recipe, columns, rows, getRowId, emptyState, sortDescriptor, defaultSortDescriptor, onSortChange, getRowHref, onRowAction, style, testID, ref, ...labels }: TableBaseProps<T>) {
  const sort = useTableSort({ columns, rows, sortDescriptor, defaultSortDescriptor, onSortChange });
  const rowHeader = rowHeaderId(columns);
  const wrapper = toStyle(recipe.wrapper, rest);
  const table = toStyle(recipe.table, rest);
  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);
  const inherit = table.label.color;
  const empty = toStyle(recipe.empty, rest);
  return (
    <View ref={ref} accessibilityLabel={labels["aria-label"]} style={[{ alignSelf: "stretch" }, style]}>
      {wrapper.shadow ? <View pointerEvents="none" {...HIDDEN} style={wrapper.shadow} /> : null}
      <ScrollView testID={testID} horizontal showsHorizontalScrollIndicator={false} style={wrapper.container}>
        <View testID={id("content")} role="table" style={[table.container, { minWidth: columns.length * TABLE_MIN_COL_W }]}>
          <Ground color={inherit}>
            <View role="row" style={{ flexDirection: "row" }}>
              {columns.map((column) => {
                const sorted = sort.descriptor?.column === column.id ? sort.descriptor.direction : undefined;
                const head = toStyle(sorted ? { ...recipe.column, box: { ...recipe.column.box, ...recipe.columnSorted.box } } : recipe.column, rest);
                const end = column.align === "end" ? toStyle(recipe.alignEnd, rest) : undefined;
                const text = [{ color: inherit }, head.label, end?.label];
                const icon = toStyle(recipe.sortIcon, rest);
                const glyph = sorted === "ascending" ? SORT_GLYPH.ascending : sorted === "descending" ? SORT_GLYPH.descending : SORT_GLYPH.none;
                const label: ReactNode = column.label;
                return (
                  <View key={column.id} testID={id(`col-${column.id}`)} role="columnheader" style={[head.container, { flex: 1, minWidth: TABLE_MIN_COL_W }]}>
                    {column.allowsSorting ? (
                      <Pressable
                        accessibilityRole="button"
                        accessibilityLabel={column.label}
                        accessibilityValue={{ text: sorted === "ascending" ? "sorted ascending" : sorted === "descending" ? "sorted descending" : "not sorted" }}
                        onPress={() => sort.toggle(column.id)}
                        style={{ flexDirection: "row" }}
                      >
                        <Text style={text}>{label}</Text>
                        <Text {...HIDDEN} style={[text, icon.container]}>
                          {glyph}
                        </Text>
                      </Pressable>
                    ) : (
                      <Text style={text}>{label}</Text>
                    )}
                  </View>
                );
              })}
            </View>
            {sort.rows.map((row, index) => {
              const href = getRowHref?.(row);
              return (
                <BodyRow
                  key={getRowId(row)}
                  testID={id(`row-${index}`)}
                  recipe={recipe}
                  columns={columns}
                  row={row}
                  index={index}
                  count={sort.rows.length}
                  rowHeader={rowHeader}
                  inherit={inherit}
                  href={href}
                  onAction={onRowAction ? () => onRowAction(row) : undefined}
                />
              );
            })}
            {sort.rows.length === 0 && emptyState ? <View style={empty.container}>{labelChildren(emptyState, [{ color: inherit }, empty.label])}</View> : null}
          </Ground>
        </View>
      </ScrollView>
    </View>
  );
}
