import { tabsSwissRecipe } from "@bauhaus/core";
import type { TabsOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { TabsBase } from "../../_base/Tabs/TabsBase";

export type TabsSwissProps = TabsOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Swiss tabs. */
export function TabsSwiss(props: TabsSwissProps) {
  return <TabsBase {...props} recipe={tabsSwissRecipe()} />;
}
