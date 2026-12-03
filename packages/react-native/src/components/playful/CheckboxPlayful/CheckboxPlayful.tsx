import { checkboxPlayfulRecipe, CHECKBOX_DEFAULTS } from "@bauhaus/core";
import type { CheckboxOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { CheckboxBase } from "../../_base/Checkbox/CheckboxBase";

export type CheckboxPlayfulProps = CheckboxOwnProps & NativeViewExtras & {
  /** Checked fill. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful checkbox. */
export function CheckboxPlayful({ color = CHECKBOX_DEFAULTS.playful.color, ...props }: CheckboxPlayfulProps) {
  return <CheckboxBase {...props} recipe={checkboxPlayfulRecipe({ color })} />;
}
