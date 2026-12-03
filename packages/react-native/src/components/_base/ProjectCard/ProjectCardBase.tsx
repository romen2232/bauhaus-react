import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, Text, View } from "react-native";
import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle, toStyles } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

export type ProjectCardBaseProps = NativeViewExtras & {
  recipe: Recipe<"root" | "tag" | "initial" | "title" | "description" | "media" | "arrow">;
  href: string;
  initial: string;
  title: string;
  description?: ReactNode;
  media?: ReactNode;
  /** Renders the look's Tag in the position the recipe gives it. */
  tag?: (p: { style: StyleProp<ViewStyle>; testID?: string }) => ReactNode;
  /** Name the link from its visible text instead of the title alone. */
  includeVisibleTextInName?: boolean;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityLabel?: string;
};

/**
 * Internal: a card that is one `Pressable` link, named by its title. Its pressed state is the
 * `group` state: slots with `hoverFrom: "group"` follow it. The initial, media and arrow are decorative.
 */
export function ProjectCardBase({
  recipe, href, initial, title, description, media, tag, includeVisibleTextInName = false,
  onPress, accessibilityLabel, style, testID,
}: ProjectCardBaseProps) {
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const s = toStyles(recipe, { pressed: false, groupPressed: pressed, reducedMotion });
  const root = toStyle(recipe.root, { pressed, groupPressed: pressed, reducedMotion });
  const press = useLinkPress({ href, onPress });
  const id = (name: string) => testID && `${testID}-${name}`;
  const text = (name: "title" | "description" | "arrow") => [{ color: root.label.color }, s[name].label];
  return (
    <View style={style}>
      {root.shadow && <View pointerEvents="none" style={root.shadow} testID={id("shadow")} />}
      <Pressable
        testID={testID}
        accessibilityRole="link"
        accessibilityLabel={accessibilityLabel ?? (includeVisibleTextInName ? undefined : title)}
        onPress={press}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={root.container}
      >
        {tag?.({ style: s.tag.container, testID: id("tag") })}
        <View testID={id("initial")} style={s.initial.container} {...HIDDEN}>
          <Text style={[{ color: root.label.color }, s.initial.label]}>{initial}</Text>
        </View>
        <View style={s.title.container}>
          <Text accessibilityRole="header" style={text("title")}>{title}</Text>
        </View>
        {description !== undefined && (
          <View style={s.description.container}>{labelChildren(description, text("description"))}</View>
        )}
        {media !== undefined && (
          <View testID={id("media")} style={s.media.container} {...HIDDEN}>
            {labelChildren(media, [{ color: root.label.color }, s.media.label])}
          </View>
        )}
        <View testID={id("arrow")} style={s.arrow.container} {...HIDDEN}>
          <Text style={text("arrow")}>→</Text>
        </View>
      </Pressable>
    </View>
  );
}
