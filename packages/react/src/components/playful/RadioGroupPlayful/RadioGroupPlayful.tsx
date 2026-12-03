"use client";
import { radioGroupPlayfulRecipe } from "@bauhaus/core";
import { radioGroupClasses } from "../../_base/Field/radio-classes.js";
import { RadioGroupBase, type RadioGroupBaseProps } from "../../_base/RadioGroup/RadioGroupBase.js";
import type { FillColor } from "../../../lib/palette.js";

export type RadioGroupPlayfulProps = Omit<RadioGroupBaseProps, "classes"> & {
  /** Fill of the selected circle. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful radio group. */
export function RadioGroupPlayful({ color = "ink", ...props }: RadioGroupPlayfulProps) {
  return <RadioGroupBase {...props} classes={radioGroupClasses(radioGroupPlayfulRecipe({ color }))} />;
}
