"use client";
import { selectPlayfulRecipe } from "@bauhaus/core";
import { selectClasses } from "../../_base/Field/select-classes.js";
import { SelectBase, type SelectBaseProps } from "../../_base/Select/SelectBase.js";

export type SelectPlayfulProps = Omit<SelectBaseProps, "classes">;

/** Playful select. */
export function SelectPlayful(props: SelectPlayfulProps) {
  return <SelectBase {...props} classes={selectClasses("playful", selectPlayfulRecipe())} />;
}
