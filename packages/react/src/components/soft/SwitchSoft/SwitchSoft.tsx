"use client";
import { switchSoftRecipe } from "@bauhaus/core";
import { switchClasses } from "../../_base/Field/toggle-classes.js";
import { SwitchBase, type SwitchBaseProps } from "../../_base/Switch/SwitchBase.js";
import type { SoftTone } from "../../../lib/palette.js";

export type SwitchSoftProps = Omit<SwitchBaseProps, "classes"> & {
  /** On fill. Defaults to `neutral`. */
  tone?: SoftTone;
};

/** Soft switch. */
export function SwitchSoft({ tone = "neutral", ...props }: SwitchSoftProps) {
  return <SwitchBase {...props} classes={switchClasses("soft", switchSoftRecipe({ tone }))} />;
}
