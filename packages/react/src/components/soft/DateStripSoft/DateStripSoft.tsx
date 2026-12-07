"use client";
import { dateStripSoftRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import { DateStripBase, type DateStripBaseProps } from "../../_base/DateStrip/DateStripBase.js";

export type DateStripSoftProps = Omit<DateStripBaseProps, "classes">;

const R = dateStripSoftRecipe();
const CLASSES = {
  // Web-only: the scroll container (p-1.5 in the recipe leaves room for the 2px ring + 2px offset).
  root: cn(toClassName(R.root), "overflow-x-auto"),
  // Web-only: pointer cursors, colour motion, the tonal hover step (same mix as SOFT_HOVER_CLASSES.sand, unselected days only) and the focus ring.
  day: cn(
    toClassName(withoutHover(R.day)),
    "cursor-pointer data-[disabled]:cursor-not-allowed motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out",
    "not-data-[selected]:data-[hovered]:bg-[color-mix(in_srgb,var(--color-bh-sand)_90%,var(--color-bh-ink))]",
    RAC_FOCUS,
  ),
  weekday: toClassName(R.weekday),
  number: toClassName(R.number),
};

/** Soft day picker: rounded sand tiles with light hero numerals; the selected day turns charcoal. */
export function DateStripSoft(props: DateStripSoftProps) {
  return <DateStripBase {...props} classes={CLASSES} />;
}
