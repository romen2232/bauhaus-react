import { tabsSoftRecipe } from "@bauhaus/core";
import type { TabsOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { TabsBase } from "../../_base/Tabs/TabsBase";

export type TabsSoftProps = TabsOwnProps & NativeViewExtras & NativeRefExtras;

/** Soft tabs. */
export function TabsSoft(props: TabsSoftProps) {
  return <TabsBase {...props} recipe={tabsSoftRecipe()} />;
}
