"use client";
import { checkboxPlayfulRecipe } from "@bauhaus/core";
import { CheckboxBase, type CheckboxBaseProps } from "../../_base/Checkbox/CheckboxBase.js";
import { checkboxClasses } from "../../_base/Field/toggle-classes.js";
import type { FillColor } from "../../../lib/palette.js";

export type CheckboxPlayfulProps = Omit<CheckboxBaseProps, "classes"> & {
  /** Checked fill. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful checkbox. */
export function CheckboxPlayful({ color = "ink", ...props }: CheckboxPlayfulProps) {
  return <CheckboxBase {...props} classes={checkboxClasses(checkboxPlayfulRecipe({ color }))} />;
}
