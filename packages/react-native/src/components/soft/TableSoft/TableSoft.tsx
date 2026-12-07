import { tableSoftRecipe } from "@bauhaus/core";
import type { TableLabelProps, TableOwnProps, TableRowActions } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { TableBase } from "../../_base/Table/TableBase";

export type TableSoftProps<T> = TableOwnProps<T> & TableLabelProps & TableRowActions<T> & NativeViewExtras & NativeRefExtras;

/** Soft table. */
export function TableSoft<T>(props: TableSoftProps<T>) {
  return <TableBase {...props} recipe={tableSoftRecipe()} />;
}
