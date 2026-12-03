import { tableSwissRecipe } from "@bauhaus/core";
import type { TableLabelProps, TableOwnProps, TableRowActions } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { TableBase } from "../../_base/Table/TableBase";

export type TableSwissProps<T> = TableOwnProps<T> & TableLabelProps & TableRowActions<T> & NativeViewExtras & { ref?: ViewRef };

/** Swiss table. */
export function TableSwiss<T>(props: TableSwissProps<T>) {
  return <TableBase {...props} recipe={tableSwissRecipe()} />;
}
