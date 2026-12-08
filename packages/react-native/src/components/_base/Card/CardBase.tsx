import { rendersNothing, type Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { useState } from "react";
import { Pressable, View } from "react-native";
import type { GestureResponderEvent } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle, toStyles } from "../../../adapter/to-style";
import { Ground } from "../../../lib/ground";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useLinkPress } from "../../../lib/use-link-press";

export type CardBaseProps = NativeViewExtras & {
  /** `decor` (a shape first inside the header) and `cap` (a band in place of a missing header) are optional and decorative. */
  recipe: Recipe<"root" | "header" | "body" | "footer"> & Partial<Recipe<"decor" | "cap">>;
  header?: ReactNode;
  footer?: ReactNode;
  href?: string;
  onPress?: (e: GestureResponderEvent) => void;
  accessibilityLabel?: string;
  children?: ReactNode;
};

/**
 * Internal: a content panel. A `View`, or one `Pressable` link with `href` (pressed shows the web hover).
 * Header, body and footer text takes its slot's text colour, else the root's, as it does on web; each slot is
 * also the ground of the controls inside it.
 * `onPress` only runs on a linked card.
 */
export function CardBase({ recipe, header, footer, href, onPress, accessibilityLabel, style, testID, children }: CardBaseProps) {
  const linked = href !== undefined;
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const state = { pressed: linked && pressed, reducedMotion };
  const s = toStyles<"root" | "header" | "body" | "footer">(recipe, state);
  const press = useLinkPress({ href, onPress });
  const ornament = (name: "decor" | "cap") => {
    const own = recipe[name];
    return (
      own && (
        <View
          testID={testID && `${testID}-${name}`}
          pointerEvents="none"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={toStyle(own, state).container}
        />
      )
    );
  };
  const slot = (name: "header" | "body" | "footer", content: ReactNode, id: string) => {
    const ground = s[name].label.color ?? s.root.label.color;
    return (
      <View testID={testID && `${testID}-${id}`} style={s[name].container}>
        {name === "header" && ornament("decor")}
        <Ground color={ground}>{labelChildren(content, [{ color: ground }, s[name].label])}</Ground>
      </View>
    );
  };
  const content = (
    <Ground color={s.root.label.color}>
      {!rendersNothing(header) ? slot("header", header, "header") : ornament("cap")}
      {slot("body", children, "body")}
      {!rendersNothing(footer) && slot("footer", footer, "footer")}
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
