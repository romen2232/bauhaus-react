"use client";
import { tabsSoftRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import { TabsBase, type TabsBaseProps } from "../../_base/Tabs/TabsBase.js";

export type TabsSoftProps = Omit<TabsBaseProps, "classes">;

// Panels get no focus offset (unlike tabs).
const PANEL_FOCUS = "outline-hidden data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-bh-ink";
const R = tabsSoftRecipe();
const CLASSES = {
  root: toClassName(R.root),
  // Web-only: `self-start` (the recipe's `self: "start"` maps to nothing on web).
  list: cn(toClassName(R.list), "self-start"),
  // Web-only: pointer cursors, colour motion, the tonal hover step (same mix as SOFT_HOVER_CLASSES.sand, unselected tabs only) and the focus ring.
  tab: cn(
    toClassName(withoutHover(R.tab)),
    "cursor-pointer data-[disabled]:cursor-not-allowed motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out",
    "not-data-[selected]:data-[hovered]:bg-[color-mix(in_srgb,var(--color-bh-sand)_90%,var(--color-bh-ink))]",
    RAC_FOCUS,
  ),
  panel: cn(toClassName(R.panel), PANEL_FOCUS),
};

/** Soft tabs as a tonal segmented control; the selected tab is a charcoal pill. */
export function TabsSoft(props: TabsSoftProps) {
  return <TabsBase {...props} classes={CLASSES} />;
}
