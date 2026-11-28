"use client";
import { ToastBase, type ToastBaseClasses, type ToastBaseProps } from "../../_base/Toast/ToastBase.js";
import { TOAST_CLASSES } from "../../../lib/overlays.js";
import { FILL_CLASSES, type FillColor } from "../../../lib/palette.js";
import { FOCUS_RING } from "../../../lib/styles.js";
import { cn } from "../../../lib/cn.js";

export type ToastRegionPlayfulProps = Omit<ToastBaseProps, "classes">;

const c = TOAST_CLASSES.playful;

/** Soft-only tones (`neutral`) have no fill here: fall back to blue. */
const fillOf = (tone: string | undefined): FillColor =>
  tone !== undefined && Object.hasOwn(FILL_CLASSES, tone) ? (tone as FillColor) : "blue";
const classes: ToastBaseClasses = {
  region: "",
  list: "",
  toast: (content) => cn(FILL_CLASSES[fillOf(content.tone)], c.toast, FOCUS_RING, c.motion),
  content: c.content,
  title: c.title,
  description: c.description,
  action: c.action,
  close: c.close,
};

/** Playful toast region: a solid colour fill (`tone`, a `FillColor`; default blue, also for tones it does not know) with a hard shadow. Enters with a short drop; there is no exit animation. */
export function ToastRegionPlayful(props: ToastRegionPlayfulProps) {
  return <ToastBase {...props} classes={classes} />;
}
