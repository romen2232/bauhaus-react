import { radioGroupSwissRecipe } from "@bauhaus/core";
import type { RadioGroupOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { RadioGroupBase } from "../../_base/RadioGroup/RadioGroupBase";

export type RadioGroupSwissProps = RadioGroupOwnProps & NativeViewExtras;

/** Swiss radio group. */
export function RadioGroupSwiss(props: RadioGroupSwissProps) {
  return <RadioGroupBase {...props} recipe={radioGroupSwissRecipe()} />;
}
