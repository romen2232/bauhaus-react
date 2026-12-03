import { dateStripSwissRecipe } from "@bauhaus/core";
import type { DateStripOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { DateStripBase } from "../../_base/DateStrip/DateStripBase";

export type DateStripSwissProps = DateStripOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Swiss day picker with an ink underline for the selected day. */
export function DateStripSwiss(props: DateStripSwissProps) {
  return <DateStripBase {...props} recipe={dateStripSwissRecipe()} />;
}
