import { radioGroupSoftRecipe, RADIO_GROUP_DEFAULTS } from "@bauhaus/core";
import type { RadioGroupOwnProps } from "@bauhaus/core";
import type { SoftTone } from "@bauhaus/tokens";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { RadioGroupBase } from "../../_base/RadioGroup/RadioGroupBase";

export type RadioGroupSoftProps = RadioGroupOwnProps & NativeViewExtras & {
  /** Fill of the selected circle. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft radio group. */
export function RadioGroupSoft({ tone = RADIO_GROUP_DEFAULTS.soft.tone, ...props }: RadioGroupSoftProps) {
  return <RadioGroupBase {...props} recipe={radioGroupSoftRecipe({ tone })} />;
}
