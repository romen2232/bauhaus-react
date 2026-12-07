import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyles } from "../../../adapter/to-style";
import { Ground } from "../../../lib/ground";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

export type CardBaseProps = NativeViewExtras & {
  recipe: Recipe<"root" | "header" | "body" | "footer">;
  header?: ReactNode;
  footer?: ReactNode;
  href?: string;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityLabel?: string;
  children?: ReactNode;
};

/**
 * Internal: a content panel. A `View`, or one `Pressable` link with `href` (pressed shows the web hover).
 * Header, body and footer text inherits the root's text colour, as it does on web.
 * `onPress` only runs on a linked card.
 */
export function CardBase({ recipe, header, footer, href, onPress, accessibilityLabel, style, testID, children }: CardBaseProps) {
  const linked = href !== undefined;
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const s = toStyles(recipe, { pressed: linked && pressed, reducedMotion });
  const press = useLinkPress({ href, onPress });
  const inherit = { color: s.root.label.color };
  const slot = (name: "header" | "body" | "footer", content: ReactNode, id: string) => (
    <View testID={testID && `${testID}-${id}`} style={s[name].container}>
      {labelChildren(content, [inherit, s[name].label])}
    </View>
  );
  const content = (
    <Ground color={s.root.label.color}>
      {header !== undefined && slot("header", header, "header")}
      {slot("body", children, "body")}
      {footer !== undefined && slot("footer", footer, "footer")}
    </Ground>
  );
  return (
    <View style={style}>
      {s.root.shadow && <View pointerEvents="none" style={s.root.shadow} testID={testID && `${testID}-shadow`} />}
      {linked ? (
        <Pressable
          testID={testID}
          accessibilityRole="link"
          accessibilityLabel={accessibilityLabel}
          onPress={press}
          onPressIn={() => setPressed(true)}
          onPressOut={() => setPressed(false)}
          style={s.root.container}
        >
          {content}
        </Pressable>
      ) : (
        <View testID={testID} style={s.root.container}>
          {content}
        </View>
      )}
    </View>
  );
}
