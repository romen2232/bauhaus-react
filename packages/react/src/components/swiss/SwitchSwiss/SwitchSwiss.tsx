"use client";
import { switchSwissRecipe } from "@bauhaus/core";
import { switchClasses } from "../../_base/Field/toggle-classes.js";
import { SwitchBase, type SwitchBaseProps } from "../../_base/Switch/SwitchBase.js";

export type SwitchSwissProps = Omit<SwitchBaseProps, "classes">;

/** Swiss switch. */
export function SwitchSwiss(props: SwitchSwissProps) {
  return <SwitchBase {...props} classes={switchClasses("swiss", switchSwissRecipe())} />;
}
