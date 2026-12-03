"use client";
import { dateStripPlayfulRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { DateStripBase, type DateStripBaseProps } from "../../_base/DateStrip/DateStripBase.js";

export type DateStripPlayfulProps = Omit<DateStripBaseProps, "classes">;

const R = dateStripPlayfulRecipe();
const CLASSES = {
  // Web-only: the scroll container.
  root: cn(toClassName(R.root), "overflow-x-auto"),
  // Web-only: pointer cursors, the data-attribute hover and the focus ring.
  day: cn(
    toClassName(withoutHover(R.day)),
    "cursor-pointer data-[hovered]:border-bh-ink data-[disabled]:cursor-not-allowed",
    "data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-bh-ink",
  ),
  weekday: toClassName(R.weekday),
  number: toClassName(R.number),
};

/** Day picker strip of sharp tiles; the selected day turns yellow with an ink border. */
export function DateStripPlayful(props: DateStripPlayfulProps) {
  return <DateStripBase {...props} classes={CLASSES} />;
}
