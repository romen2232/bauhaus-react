"use client";
import { tabsSwissRecipe } from "@bauhaus/core";
import { toClassName, withoutHover } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { SWISS_RAC_FOCUS } from "../../../lib/styles.js";
import { TabsBase, type TabsBaseProps } from "../../_base/Tabs/TabsBase.js";

export type TabsSwissProps = Omit<TabsBaseProps, "classes">;

const R = tabsSwissRecipe();
const CLASSES = {
  root: toClassName(R.root),
  list: toClassName(R.list),
  // Web-only: overlap the list rule by 1px, pointer cursors, the data-attribute hover and the focus ring.
  tab: cn(toClassName(withoutHover(R.tab)), "-mb-px cursor-pointer data-[hovered]:text-bh-ink data-[disabled]:cursor-not-allowed", SWISS_RAC_FOCUS),
  panel: cn(toClassName(R.panel), SWISS_RAC_FOCUS),
};

/** Swiss tabs with an ink underline as the selected state's non-colour cue. */
export function TabsSwiss(props: TabsSwissProps) {
  return <TabsBase {...props} classes={CLASSES} />;
}
