import { radioGroupPlayfulRecipe, RADIO_GROUP_DEFAULTS } from "@bauhaus/core";
import type { RadioGroupOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { RadioGroupBase } from "../../_base/RadioGroup/RadioGroupBase";

export type RadioGroupPlayfulProps = RadioGroupOwnProps & NativeViewExtras & {
  /** Fill of the selected circle. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful radio group. */
export function RadioGroupPlayful({ tone = RADIO_GROUP_DEFAULTS.playful.tone, ...props }: RadioGroupPlayfulProps) {
  return <RadioGroupBase {...props} recipe={radioGroupPlayfulRecipe({ tone })} />;
}
