import { radioGroupPlayfulRecipe, RADIO_GROUP_DEFAULTS } from "@bauhaus/core";
import type { RadioGroupOwnProps } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { RadioGroupBase } from "../../_base/RadioGroup/RadioGroupBase";

export type RadioGroupPlayfulProps = RadioGroupOwnProps & NativeViewExtras & {
  /** Fill of the selected circle. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful radio group. */
export function RadioGroupPlayful({ color = RADIO_GROUP_DEFAULTS.playful.color, ...props }: RadioGroupPlayfulProps) {
  return <RadioGroupBase {...props} recipe={radioGroupPlayfulRecipe({ color })} />;
}
