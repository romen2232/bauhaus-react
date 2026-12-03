"use client";
import { selectSoftRecipe } from "@bauhaus/core";
import { selectClasses } from "../../_base/Field/select-classes.js";
import { SelectBase, type SelectBaseProps } from "../../_base/Select/SelectBase.js";

export type SelectSoftProps = Omit<SelectBaseProps, "classes">;

/** Soft select. */
export function SelectSoft(props: SelectSoftProps) {
  return <SelectBase {...props} classes={selectClasses("soft", selectSoftRecipe())} />;
}
