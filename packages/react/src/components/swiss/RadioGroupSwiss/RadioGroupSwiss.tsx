"use client";
import { radioGroupSwissRecipe } from "@bauhaus/core";
import { radioGroupClasses } from "../../_base/Field/radio-classes.js";
import { RadioGroupBase, type RadioGroupBaseProps } from "../../_base/RadioGroup/RadioGroupBase.js";

export type RadioGroupSwissProps = Omit<RadioGroupBaseProps, "classes">;

/** Swiss radio group. */
export function RadioGroupSwiss(props: RadioGroupSwissProps) {
  return <RadioGroupBase {...props} classes={radioGroupClasses(radioGroupSwissRecipe())} />;
}
