import { dateStripPlayfulRecipe } from "@bauhaus/core";
import type { DateStripOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { DateStripBase } from "../../_base/DateStrip/DateStripBase";

export type DateStripPlayfulProps = DateStripOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Playful day picker strip of sharp tiles; the selected day turns yellow. */
export function DateStripPlayful(props: DateStripPlayfulProps) {
  return <DateStripBase {...props} recipe={dateStripPlayfulRecipe()} />;
}
