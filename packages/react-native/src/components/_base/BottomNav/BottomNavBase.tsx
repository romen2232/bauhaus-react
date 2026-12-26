import type { BottomNavItem, BottomNavOwnProps, Recipe } from "@bauhaus/core";
import { space } from "@bauhaus/tokens";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { GestureResponderEvent } from "react-native";
import type { TextStyle } from "react-native";
import { hexOf } from "../../../adapter/style-map";
import { toStyles } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

/** Native-only: `onPress` runs first, then `href` is opened, as with every pressable (use it for in-app navigation). */
export type NativeBottomNavItem = BottomNavItem & {
  /** Runs on press, before `href` is opened. */
  onPress?: (e: GestureResponderEvent) => void;
};

/** Skin props: core's own props with native items. */
export type NativeBottomNavProps = Omit<BottomNavOwnProps, "items"> & {
  /** The destinations, left to right. Each is a `NativeBottomNavItem`. */
  items: NativeBottomNavItem[];
};

type Slots = "root" | "list" | "item" | "link" | "icon" | "label";

export type BottomNavBaseProps = NativeViewExtras & {
  recipe: Recipe<Slots>;
  label: string;
  items: NativeBottomNavItem[];
  showLabels?: boolean;
};

type NavItemProps = { recipe: Recipe<Slots>; item: NativeBottomNavItem; showLabels: boolean; inherit: TextStyle["color"]; testID?: string; index: number };

function NavItem({ recipe, item, showLabels, inherit, testID, index }: NavItemProps) {
  const [pressed, setPressed] = useState(false);
  const current = item.current === true;
  const s = toStyles(recipe, { pressed, reducedMotion: false, current });
  const press = useLinkPress({ href: item.href, onPress: item.onPress });
  const text = { color: s.link.label.color ?? inherit };
  const id = (name: string) => testID && `${testID}-${name}-${index}`;
  const dot = current ? recipe.link.current?.dot : undefined;
  return (
    // Items keep their own width until the bar is too narrow, then share what there is.
    <View testID={id("item")} style={[s.item.container, { flexShrink: 1, minWidth: 0 }]}>
      <Pressable
        testID={id("link")}
        accessibilityRole="link"
        accessibilityLabel={item.label}
        accessibilityState={{ selected: current }}
        onPress={press}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={s.link.container}
      >
        <View testID={id("icon")} style={s.icon.container} {...HIDDEN}>
          {labelChildren(item.icon, [text, s.icon.label])}
        </View>
        {showLabels && (
          <View style={s.label.container}>
            <Text numberOfLines={1} adjustsFontSizeToFit style={[text, s.label.label]}>
              {item.label}
            </Text>
          </View>
        )}
        {dot && (
          <View
            testID={id("dot")}
            pointerEvents="none"
            style={{ position: "absolute", left: 0, right: 0, bottom: space(1), alignItems: "center" }}
            {...HIDDEN}
          >
            <View style={{ width: space(1.5), height: space(1.5), borderRadius: 9999, backgroundColor: hexOf(dot) }} />
          </View>
        )}
      </Pressable>
    </View>
  );
}

/**
 * Internal: an icon navigation bar of link items. The root is named by `label` (RN has no navigation
 * role); each item is a link named by its label whether or not the text shows, and the current one is `selected`.
 */
export function BottomNavBase({ recipe, label, items, showLabels = false, style, testID }: BottomNavBaseProps) {
  const s = toStyles(recipe, { pressed: false, reducedMotion: false });
  return (
    <View testID={testID} accessibilityLabel={label} style={[s.root.container, style]}>
      <View testID={testID && `${testID}-list`} style={s.list.container}>
        {items.map((item, i) => (
          <NavItem key={item.href} recipe={recipe} item={item} showLabels={showLabels} inherit={s.root.label.color} testID={testID} index={i} />
        ))}
      </View>
    </View>
  );
}
