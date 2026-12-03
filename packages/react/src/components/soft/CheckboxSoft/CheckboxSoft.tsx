"use client";
import { checkboxSoftRecipe } from "@bauhaus/core";
import { CheckboxBase, type CheckboxBaseProps } from "../../_base/Checkbox/CheckboxBase.js";
import { checkboxClasses } from "../../_base/Field/toggle-classes.js";
import type { SoftTone } from "../../../lib/palette.js";

export type CheckboxSoftProps = Omit<CheckboxBaseProps, "classes"> & {
  /** Checked fill. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft checkbox. */
export function CheckboxSoft({ tone = "neutral", ...props }: CheckboxSoftProps) {
  return <CheckboxBase {...props} classes={checkboxClasses(checkboxSoftRecipe({ tone }))} />;
}
