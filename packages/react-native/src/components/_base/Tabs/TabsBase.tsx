import { useTabs } from "@bauhaus/core";
import type { TabItem, TabsOwnProps, TabsRecipe } from "@bauhaus/core";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";

export type TabsBaseProps = TabsOwnProps & NativeViewExtras & NativeRefExtras & { recipe: TabsRecipe };

type TabButtonProps = { recipe: TabsRecipe; item: TabItem; selected: boolean; onPress: () => void; testID?: string };

function TabButton({ recipe, item, selected, onPress, testID }: TabButtonProps) {
  const [pressed, setPressed] = useState(false);
  const disabled = item.disabled === true;
  const s = toStyle(recipe.tab, { pressed: pressed && !disabled, reducedMotion: false, selected, disabled });
  return (
    <Pressable
      testID={testID}
      accessibilityRole="tab"
      accessibilityLabel={typeof item.title === "string" ? item.title : undefined}
      accessibilityState={{ selected, disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={s.container}
    >
      {labelChildren(item.title, s.label)}
    </Pressable>
  );
}

/**
 * Internal: tabs. The list is a wrapping `tablist` of `tab` pressables and only the selected panel renders. Arrow-key
 * navigation is web-only. `ref` is the root `View`.
 */
export function TabsBase({ recipe, label, items, selectedKey, defaultSelectedKey, onSelectionChange, style, testID, ref }: TabsBaseProps) {
  const { state, selectedItem } = useTabs({ items, selectedKey, defaultSelectedKey, onSelectionChange });
  const id = (part: string, key?: string) => (testID ? `${testID}-${part}${key === undefined ? "" : `-${key}`}` : undefined);
  const root = toStyle(recipe.root, { pressed: false, reducedMotion: false });
  const list = toStyle(recipe.list, { pressed: false, reducedMotion: false });
  const panel = toStyle(recipe.panel, { pressed: false, reducedMotion: false });
  return (
    <View ref={ref} testID={testID} style={[root.container, style]}>
      <View testID={id("list")} accessibilityRole="tablist" accessibilityLabel={label} style={list.container}>
        {items.map((item) => (
          <TabButton
            key={item.id}
            testID={id("tab", item.id)}
            recipe={recipe}
            item={item}
            selected={selectedItem?.id === item.id}
            onPress={() => state.setSelectedKey(item.id)}
          />
        ))}
      </View>
      {selectedItem ? (
        <View
          key={selectedItem.id}
          testID={id("panel")}
          accessibilityLabel={typeof selectedItem.title === "string" ? selectedItem.title : undefined}
          style={panel.container}
        >
          {labelChildren(selectedItem.content, panel.label)}
        </View>
      ) : null}
    </View>
  );
}
