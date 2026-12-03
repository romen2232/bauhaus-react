"use client";
import { switchPlayfulRecipe } from "@bauhaus/core";
import { switchClasses } from "../../_base/Field/toggle-classes.js";
import { SwitchBase, type SwitchBaseProps } from "../../_base/Switch/SwitchBase.js";
import type { FillColor } from "../../../lib/palette.js";

export type SwitchPlayfulProps = Omit<SwitchBaseProps, "classes"> & {
  /** On fill. Defaults to `ink`. */
  color?: FillColor;
};

/** Playful switch. */
export function SwitchPlayful({ color = "ink", ...props }: SwitchPlayfulProps) {
  return <SwitchBase {...props} classes={switchClasses("playful", switchPlayfulRecipe({ color }))} />;
}
