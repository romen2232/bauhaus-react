import { checkboxSoftRecipe, CHECKBOX_DEFAULTS } from "@bauhaus/core";
import type { CheckboxOwnProps } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { CheckboxBase } from "../../_base/Checkbox/CheckboxBase";

export type CheckboxSoftProps = CheckboxOwnProps & NativeViewExtras & {
  /** Checked fill. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft checkbox. */
export function CheckboxSoft({ tone = CHECKBOX_DEFAULTS.soft.tone, ...props }: CheckboxSoftProps) {
  return <CheckboxBase {...props} recipe={checkboxSoftRecipe({ tone })} />;
}
