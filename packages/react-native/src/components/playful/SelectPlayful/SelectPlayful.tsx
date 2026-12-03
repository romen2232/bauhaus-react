import { selectPlayfulRecipe } from "@bauhaus/core";
import type { SelectOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SelectBase } from "../../_base/Select/SelectBase";

export type SelectPlayfulProps = SelectOwnProps & NativeViewExtras;

/** Playful select. */
export function SelectPlayful(props: SelectPlayfulProps) {
  return <SelectBase {...props} recipe={selectPlayfulRecipe()} />;
}
