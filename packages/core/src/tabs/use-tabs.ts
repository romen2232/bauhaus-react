import { createElement } from "react";
import { Item } from "react-stately/Item";
import { useTabListState, type TabListState } from "react-stately/useTabListState";
import type { TabItem, TabsOwnProps } from "./types.ts";

/** The selected tab of a tab list. A thin wrapper over `useTabListState`: an unknown key falls back to the first enabled tab. */
export function useTabs(p: Pick<TabsOwnProps, "items" | "selectedKey" | "defaultSelectedKey" | "onSelectionChange">): {
  state: TabListState<TabItem>;
  selectedItem: TabItem | undefined;
} {
  const state = useTabListState<TabItem>({
    items: p.items,
    children: (i) => createElement(Item<TabItem>, { key: i.id, textValue: typeof i.title === "string" ? i.title : i.id, children: i.title }),
    selectedKey: p.selectedKey,
    defaultSelectedKey: p.defaultSelectedKey,
    onSelectionChange: p.onSelectionChange ? (key) => p.onSelectionChange?.(String(key)) : undefined,
    disabledKeys: p.items.filter((i) => i.disabled).map((i) => i.id),
  });
  // A controlled key naming no tab leaves `state.selectedKey` on that key, so fall back to the first enabled tab here.
  const selectedItem = p.items.find((i) => i.id === state.selectedKey) ?? p.items.find((i) => !i.disabled);
  return { state, selectedItem };
}
