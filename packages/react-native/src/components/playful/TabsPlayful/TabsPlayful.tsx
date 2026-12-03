import { tabsPlayfulRecipe } from "@bauhaus/core";
import type { TabsOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { TabsBase } from "../../_base/Tabs/TabsBase";

export type TabsPlayfulProps = TabsOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Playful tabs. */
export function TabsPlayful(props: TabsPlayfulProps) {
  return <TabsBase {...props} recipe={tabsPlayfulRecipe()} />;
}
