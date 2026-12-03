import { selectSoftRecipe } from "@bauhaus/core";
import type { SelectOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SelectBase } from "../../_base/Select/SelectBase";

export type SelectSoftProps = SelectOwnProps & NativeViewExtras;

/** Soft select. */
export function SelectSoft(props: SelectSoftProps) {
  return <SelectBase {...props} recipe={selectSoftRecipe()} />;
}
