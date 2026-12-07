import { tabsSwissRecipe } from "@bauhaus/core";
import type { TabsOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { TabsBase } from "../../_base/Tabs/TabsBase";

export type TabsSwissProps = TabsOwnProps & NativeViewExtras & NativeRefExtras;

/** Swiss tabs. */
export function TabsSwiss(props: TabsSwissProps) {
  return <TabsBase {...props} recipe={tabsSwissRecipe()} />;
}
