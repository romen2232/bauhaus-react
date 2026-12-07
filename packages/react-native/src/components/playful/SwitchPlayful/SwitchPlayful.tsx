import { switchPlayfulRecipe, SWITCH_DEFAULTS } from "@bauhaus/core";
import type { SwitchOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { SwitchBase } from "../../_base/Switch/SwitchBase";

export type SwitchPlayfulProps = SwitchOwnProps & NativeViewExtras & {
  /** On fill. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful switch. */
export function SwitchPlayful({ tone = SWITCH_DEFAULTS.playful.tone, ...props }: SwitchPlayfulProps) {
  return <SwitchBase {...props} recipe={switchPlayfulRecipe({ tone })} />;
}
