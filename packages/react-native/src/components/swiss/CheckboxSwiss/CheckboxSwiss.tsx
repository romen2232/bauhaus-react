import { checkboxSwissRecipe } from "@bauhaus/core";
import type { CheckboxOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { CheckboxBase } from "../../_base/Checkbox/CheckboxBase";

export type CheckboxSwissProps = CheckboxOwnProps & NativeViewExtras;

/** Swiss checkbox. */
export function CheckboxSwiss(props: CheckboxSwissProps) {
  return <CheckboxBase {...props} recipe={checkboxSwissRecipe()} />;
}
