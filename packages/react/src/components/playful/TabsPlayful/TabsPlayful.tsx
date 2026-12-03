"use client";
import { tabsPlayfulRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import { TabsBase, type TabsBaseProps } from "../../_base/Tabs/TabsBase.js";

export type TabsPlayfulProps = Omit<TabsBaseProps, "classes">;

// Panels get no focus offset (unlike tabs).
const PANEL_FOCUS = "outline-hidden data-[focus-visible]:outline-solid data-[focus-visible]:outline-2 data-[focus-visible]:outline-bh-ink";
const R = tabsPlayfulRecipe();
const CLASSES = {
  root: toClassName(R.root),
  list: toClassName(R.list),
  // Web-only: pointer cursors and the data-attribute focus ring.
  tab: cn(toClassName(withoutHover(R.tab)), "cursor-pointer data-[disabled]:cursor-not-allowed", RAC_FOCUS),
  panel: cn(toClassName(R.panel), PANEL_FOCUS),
};

/** Tabs whose selected tab becomes a filled ink pill. */
export function TabsPlayful(props: TabsPlayfulProps) {
  return <TabsBase {...props} classes={CLASSES} />;
}
