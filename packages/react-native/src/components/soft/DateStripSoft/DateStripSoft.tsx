import { dateStripSoftRecipe } from "@bauhaus/core";
import type { DateStripOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { DateStripBase } from "../../_base/DateStrip/DateStripBase";

export type DateStripSoftProps = DateStripOwnProps & NativeViewExtras & NativeRefExtras;

/** Soft day picker: rounded sand tiles; the selected day turns charcoal. */
export function DateStripSoft(props: DateStripSoftProps) {
  return <DateStripBase {...props} recipe={dateStripSoftRecipe()} />;
}
