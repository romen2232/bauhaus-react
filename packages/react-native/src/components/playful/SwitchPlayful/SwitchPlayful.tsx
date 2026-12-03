import { switchPlayfulRecipe, SWITCH_DEFAULTS } from "@bauhaus/core";
import type { SwitchOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SwitchBase } from "../../_base/Switch/SwitchBase";

export type SwitchPlayfulProps = SwitchOwnProps & NativeViewExtras & {
  /** On fill. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful switch. */
export function SwitchPlayful({ color = SWITCH_DEFAULTS.playful.color, ...props }: SwitchPlayfulProps) {
  return <SwitchBase {...props} recipe={switchPlayfulRecipe({ color })} />;
}
