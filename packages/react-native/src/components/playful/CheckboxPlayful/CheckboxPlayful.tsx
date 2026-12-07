import { checkboxPlayfulRecipe, CHECKBOX_DEFAULTS } from "@bauhaus/core";
import type { CheckboxOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { CheckboxBase } from "../../_base/Checkbox/CheckboxBase";

export type CheckboxPlayfulProps = CheckboxOwnProps & NativeViewExtras & {
  /** Checked fill. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful checkbox. */
export function CheckboxPlayful({ tone = CHECKBOX_DEFAULTS.playful.tone, ...props }: CheckboxPlayfulProps) {
  return <CheckboxBase {...props} recipe={checkboxPlayfulRecipe({ tone })} />;
}
