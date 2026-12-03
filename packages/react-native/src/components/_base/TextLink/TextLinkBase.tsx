import { ARROW_GLYPH } from "@bauhaus/core";
import type { Recipe, TextLinkArrow } from "@bauhaus/core";
import type { ReactNode } from "react";
import { useState } from "react";
import type { GestureResponderEvent } from "react-native";
import { Text } from "react-native";
import { toStyles } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeTextExtras } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

export type TextLinkBaseProps = NativeTextExtras & {
  recipe: Recipe<"root" | "arrow">;
  href: string;
  arrow?: TextLinkArrow;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityLabel?: string;
  children?: ReactNode;
};

/**
 * Internal: an inline link. It is a `Text`, never a `Pressable`, so it flows inside a paragraph and
 * nests in other `Text`. Pressed shows the web hover visuals. Gap, underline thickness and offset are web-only.
 */
export function TextLinkBase({ recipe, href, arrow, onPress, style, testID, accessibilityLabel, children }: TextLinkBaseProps) {
  const [pressed, setPressed] = useState(false);
  const s = toStyles(recipe, { pressed, reducedMotion: false });
  return (
    <Text
      testID={testID}
      accessibilityRole="link"
      accessibilityLabel={accessibilityLabel}
      onPress={useLinkPress({ href, onPress })}
      onPressIn={() => setPressed(true)}
      onPressOut={() => setPressed(false)}
      style={[s.root.label, style]}
    >
      {children}
      {arrow && (
        <Text {...HIDDEN} style={s.arrow.label}>
          {` ${ARROW_GLYPH[arrow]}`}
        </Text>
      )}
    </Text>
  );
}
