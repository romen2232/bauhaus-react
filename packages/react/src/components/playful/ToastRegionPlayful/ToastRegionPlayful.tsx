"use client";
import { playfulToastTone, toastPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TOAST_CLASSES } from "../../../lib/overlays.js";
import { ToastBase, type ToastBaseClasses, type ToastBaseProps } from "../../_base/Toast/ToastBase.js";

export type ToastRegionPlayfulProps = Omit<ToastBaseProps, "classes">;

// Web-only literals on top of the recipe: the `starting:` entry motion and the action and close focus rings.
const c = TOAST_CLASSES.playful;
const classes: ToastBaseClasses = {
  region: "",
  list: "",
  toast: (content) => cn(toClassName(toastPlayfulRecipe({ tone: playfulToastTone(content.tone) }).toast), c.motion),
  content: c.content,
  title: c.title,
  description: c.description,
  action: c.action,
  controls: c.controls,
  close: c.close,
};

/** Playful toast region: a solid colour fill (`tone`, a `FillColor`; default blue, also for tones it does not know) with a hard shadow. Enters with a short drop; there is no exit animation. */
export function ToastRegionPlayful(props: ToastRegionPlayfulProps) {
  return <ToastBase {...props} classes={classes} />;
}
