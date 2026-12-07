"use client";
import { useTabs } from "@bauhaus/core";
import type { TabListState } from "react-stately/useTabListState";
import type { TabItem, TabsOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useHover, useTab, useTabList, useTabPanel } from "react-aria";
import { cn } from "../../../lib/cn.js";

export type { TabItem };

export type TabsBaseClasses = { root: string; list: string; tab: string; panel: string };

export type TabsBaseProps = TabsOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  /** Style selection with the `data-[selected]:` attribute in `tab`. */
  classes: TabsBaseClasses;
};

// react-aria bundles its own react-stately, so its state types are a separate declaration of the same shape.
type AriaTabState = Parameters<typeof useTab>[1];

const flag = (on: boolean) => (on ? "" : undefined);

function TabButton({ item, state, className }: { item: TabItem; state: TabListState<TabItem>; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { tabProps, isSelected, isDisabled, isPressed } = useTab({ key: item.id }, state as unknown as AriaTabState, ref);
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <div
      {...mergeProps(tabProps, hoverProps, focusProps)}
      ref={ref}
      className={className}
      data-selected={flag(isSelected)}
      data-disabled={flag(isDisabled)}
      data-hovered={flag(isHovered)}
      data-pressed={flag(isPressed)}
      data-focus-visible={flag(isFocusVisible)}
    >
      {item.title}
    </div>
  );
}

function Panel({ item, state, className }: { item: TabItem; state: TabListState<TabItem>; className: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const { tabPanelProps } = useTabPanel({ id: item.id }, state as unknown as AriaTabState, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <div {...mergeProps(tabPanelProps, focusProps)} ref={ref} className={className} data-focus-visible={flag(isFocusVisible)}>
      {item.content}
    </div>
  );
}

/** Internal: tabs on React Aria hooks (arrow-key navigation, disabled tabs skipped). */
export function TabsBase({ label, items, selectedKey, defaultSelectedKey, onSelectionChange, className, ref, classes }: TabsBaseProps) {
  const { state, selectedItem } = useTabs({ items, selectedKey, defaultSelectedKey, onSelectionChange });
  const listRef = useRef<HTMLDivElement>(null);
  const { tabListProps } = useTabList({ "aria-label": label }, state as unknown as AriaTabState, listRef);
  return (
    <div ref={ref} className={cn(classes.root, className)}>
      <div {...tabListProps} ref={listRef} className={classes.list}>
        {items.map((item) => (
          <TabButton key={item.id} item={item} state={state} className={classes.tab} />
        ))}
      </div>
      {selectedItem ? <Panel key={selectedItem.id} item={selectedItem} state={state} className={classes.panel} /> : null}
    </div>
  );
}
