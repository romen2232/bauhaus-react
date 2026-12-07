"use client";
import { tabsPlayfulRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { RAC_FOCUS } from "../../../lib/styles.js";
import { TabsBase, type TabsBaseProps } from "../../_base/Tabs/TabsBase.js";

export type TabsPlayfulProps = Omit<TabsBaseProps, "classes">;

const R = tabsPlayfulRecipe();
const CLASSES = {
  root: toClassName(R.root),
  list: toClassName(R.list),
  // Web-only: pointer cursors and the data-attribute focus ring.
  tab: cn(toClassName(withoutHover(R.tab)), "cursor-pointer data-[disabled]:cursor-not-allowed", RAC_FOCUS),
  panel: cn(toClassName(R.panel), RAC_FOCUS),
};

/** Tabs whose selected tab becomes a filled ink pill. */
export function TabsPlayful(props: TabsPlayfulProps) {
  return <TabsBase {...props} classes={CLASSES} />;
}
