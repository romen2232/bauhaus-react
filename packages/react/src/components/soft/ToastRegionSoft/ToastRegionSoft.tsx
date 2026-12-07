"use client";
import { softToastTone, toastSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TOAST_CLASSES } from "../../../lib/overlays.js";
import { ToastBase, type ToastBaseClasses, type ToastBaseProps } from "../../_base/Toast/ToastBase.js";

export type ToastRegionSoftProps = Omit<ToastBaseProps, "classes">;

// Web-only literals on top of the recipe: the `starting:` entry motion and the action and close focus rings.
const c = TOAST_CLASSES.soft;
const classes: ToastBaseClasses = {
  region: "",
  list: "",
  toast: () => cn(c.toast, c.motion),
  marker: (content) => toClassName(toastSoftRecipe({ tone: softToastTone(content.tone) }).marker),
  content: c.content,
  title: c.title,
  description: c.description,
  action: c.action,
  controls: c.controls,
  close: c.close,
};

/** Soft toast region: a charcoal pill with paper text and a tone dot. Enters with a short slide and fade; there is no exit animation. */
export function ToastRegionSoft(props: ToastRegionSoftProps) {
  return <ToastBase {...props} classes={classes} />;
}
