"use client";
import { menuOverlaySoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import { MenuOverlayBase, type MenuOverlayBaseProps } from "../../_base/MenuOverlay/MenuOverlayBase.js";

export type MenuOverlaySoftProps = Omit<MenuOverlayBaseProps, "classes">;

// Web-only literals: the focus ring on `data-focus-visible`, the portal overlay's positioning and scrolling, the
// block link, and `aria-current` underline/colours the recipe's `current` does not draw.
const R = menuOverlaySoftRecipe();
const CLASSES = {
  trigger: cn(toClassName(R.trigger), RAC_FOCUS),
  overlay: cn(toClassName(R.overlay), "fixed inset-0 z-50"),
  panel: cn(toClassName(R.panel), "h-full overflow-y-auto"),
  close: cn(toClassName(R.close), RAC_FOCUS),
  list: toClassName(R.list),
  item: toClassName(R.item),
  link: cn(toClassName(R.link), "block"),
  secondary: toClassName(R.secondary),
};

/** Fullscreen paper menu with a rounded sand sheet; links separated by space, not rules (OffMenu, Soft look). */
export function MenuOverlaySoft(props: MenuOverlaySoftProps) {
  return <MenuOverlayBase {...props} classes={CLASSES} />;
}
