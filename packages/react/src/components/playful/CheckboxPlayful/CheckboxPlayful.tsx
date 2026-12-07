"use client";
import { checkboxPlayfulRecipe } from "@bauhaus/core";
import { CheckboxBase, type CheckboxBaseProps } from "../../_base/Checkbox/CheckboxBase.js";
import { checkboxClasses } from "../../_base/Field/toggle-classes.js";
import type { FillColor } from "../../../lib/palette.js";

export type CheckboxPlayfulProps = Omit<CheckboxBaseProps, "classes"> & {
  /** Checked fill. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful checkbox. */
export function CheckboxPlayful({ tone = "ink", ...props }: CheckboxPlayfulProps) {
  return <CheckboxBase {...props} classes={checkboxClasses(checkboxPlayfulRecipe({ tone }))} />;
}
