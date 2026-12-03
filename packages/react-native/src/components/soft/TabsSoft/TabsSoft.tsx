import { tabsSoftRecipe } from "@bauhaus/core";
import type { TabsOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { TabsBase } from "../../_base/Tabs/TabsBase";

export type TabsSoftProps = TabsOwnProps & NativeViewExtras & { ref?: ViewRef };

/** Soft tabs. */
export function TabsSoft(props: TabsSoftProps) {
  return <TabsBase {...props} recipe={tabsSoftRecipe()} />;
}
