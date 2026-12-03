"use client";
import { selectSwissRecipe } from "@bauhaus/core";
import { selectClasses } from "../../_base/Field/select-classes.js";
import { SelectBase, type SelectBaseProps } from "../../_base/Select/SelectBase.js";

export type SelectSwissProps = Omit<SelectBaseProps, "classes">;

/** Swiss select. */
export function SelectSwiss(props: SelectSwissProps) {
  return <SelectBase {...props} classes={selectClasses("swiss", selectSwissRecipe())} />;
}
