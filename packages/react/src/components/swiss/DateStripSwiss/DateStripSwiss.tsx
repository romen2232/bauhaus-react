"use client";
import { dateStripSwissRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { DateStripBase, type DateStripBaseProps } from "../../_base/DateStrip/DateStripBase.js";

export type DateStripSwissProps = Omit<DateStripBaseProps, "classes">;

const R = dateStripSwissRecipe();
const CLASSES = {
  // Web-only: the scroll container (p-1.5 in the recipe leaves room for the 2px ring + 2px offset).
  root: cn(toClassName(R.root), "overflow-x-auto"),
  // Web-only: pointer cursors, the data-attribute hover and the focus ring.
  day: cn(
    toClassName(withoutHover(R.day)),
    "cursor-pointer data-[hovered]:text-bh-ink data-[disabled]:cursor-not-allowed",
    "data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-offset-2 data-[focus-visible]:outline-bh-ink",
  ),
  weekday: toClassName(R.weekday),
  number: toClassName(R.number),
};

/** Swiss day picker with quiet labels and an ink underline for the selected day. */
export function DateStripSwiss(props: DateStripSwissProps) {
  return <DateStripBase {...props} classes={CLASSES} />;
}
