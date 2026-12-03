import { selectSwissRecipe } from "@bauhaus/core";
import type { SelectOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SelectBase } from "../../_base/Select/SelectBase";

export type SelectSwissProps = SelectOwnProps & NativeViewExtras;

/** Swiss select. */
export function SelectSwiss(props: SelectSwissProps) {
  return <SelectBase {...props} recipe={selectSwissRecipe()} />;
}
