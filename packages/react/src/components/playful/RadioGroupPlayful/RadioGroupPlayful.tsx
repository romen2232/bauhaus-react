"use client";
import { radioGroupPlayfulRecipe } from "@bauhaus/core";
import { radioGroupClasses } from "../../_base/Field/radio-classes.js";
import { RadioGroupBase, type RadioGroupBaseProps } from "../../_base/RadioGroup/RadioGroupBase.js";
import type { FillColor } from "../../../lib/palette.js";

export type RadioGroupPlayfulProps = Omit<RadioGroupBaseProps, "classes"> & {
  /** Fill of the selected circle. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful radio group. */
export function RadioGroupPlayful({ tone = "ink", ...props }: RadioGroupPlayfulProps) {
  return <RadioGroupBase {...props} classes={radioGroupClasses(radioGroupPlayfulRecipe({ tone }))} />;
}
