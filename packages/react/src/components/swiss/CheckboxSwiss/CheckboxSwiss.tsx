"use client";
import { checkboxSwissRecipe } from "@bauhaus/core";
import { CheckboxBase, type CheckboxBaseProps } from "../../_base/Checkbox/CheckboxBase.js";
import { checkboxClasses } from "../../_base/Field/toggle-classes.js";

export type CheckboxSwissProps = Omit<CheckboxBaseProps, "classes">;

/** Swiss checkbox. */
export function CheckboxSwiss(props: CheckboxSwissProps) {
  return <CheckboxBase {...props} classes={checkboxClasses(checkboxSwissRecipe())} />;
}
