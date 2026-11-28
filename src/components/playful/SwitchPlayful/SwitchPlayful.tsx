"use client";
import { SwitchBase, type SwitchBaseProps } from "../../_base/Switch/SwitchBase.js";
import { SWITCH_CLASSES, PLAYFUL_CHECKED } from "../../../lib/fields.js";
import { cn } from "../../../lib/cn.js";
import type { FillColor } from "../../../lib/palette.js";

export type SwitchPlayfulProps = Omit<SwitchBaseProps, "classes"> & {
  /** On fill. Defaults to `ink`. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** Playful switch. */
export function SwitchPlayful({ tone = "ink", ...props }: SwitchPlayfulProps) {
  const classes = SWITCH_CLASSES.playful;
  return <SwitchBase {...props} classes={{ ...classes, track: cn(classes.track, PLAYFUL_CHECKED[tone]) }} />;
}
