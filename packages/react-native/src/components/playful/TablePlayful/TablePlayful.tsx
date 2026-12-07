import { tablePlayfulRecipe } from "@bauhaus/core";
import type { TableLabelProps, TableOwnProps, TableRowActions } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { TableBase } from "../../_base/Table/TableBase";

export type TablePlayfulProps<T> = TableOwnProps<T> & TableLabelProps & TableRowActions<T> & NativeViewExtras & NativeRefExtras;

/** Playful table. */
export function TablePlayful<T>(props: TablePlayfulProps<T>) {
  return <TableBase {...props} recipe={tablePlayfulRecipe()} />;
}
