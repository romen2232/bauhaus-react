"use client";
import { radioGroupSoftRecipe } from "@bauhaus/core";
import { radioGroupClasses } from "../../_base/Field/radio-classes.js";
import { RadioGroupBase, type RadioGroupBaseProps } from "../../_base/RadioGroup/RadioGroupBase.js";
import type { SoftTone } from "../../../lib/palette.js";

export type RadioGroupSoftProps = Omit<RadioGroupBaseProps, "classes"> & {
  /** Fill of the selected circle. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft radio group. */
export function RadioGroupSoft({ tone = "neutral", ...props }: RadioGroupSoftProps) {
  return <RadioGroupBase {...props} classes={radioGroupClasses(radioGroupSoftRecipe({ tone }))} />;
}
