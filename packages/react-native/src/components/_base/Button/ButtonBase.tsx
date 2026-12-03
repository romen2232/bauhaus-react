import { useButton } from "@bauhaus/core";
import type { ButtonOwnProps, SlotRecipe } from "@bauhaus/core";
import { Children, useState } from "react";
import type { GestureResponderEvent } from "react-native";
import { Linking, Pressable, Text, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle } from "../../../adapter/to-style";
import type { NativeButtonExtras } from "./types";

export type ButtonBaseProps = ButtonOwnProps & NativeButtonExtras & { recipe: SlotRecipe };

/** Internal: renders a recipe as a Pressable. Pressed shows the web hover visuals; `href` opens the URL. */
export function ButtonBase({ recipe, disabled, href, onPress, style, testID, accessibilityLabel, children }: ButtonBaseProps) {
  const { kind, isDisabled, guard } = useButton({ disabled, href });
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const s = toStyle(recipe, { pressed, reducedMotion });
  const press = guard((e: GestureResponderEvent) => {
    onPress?.(e);
    if (href !== undefined) void Linking.openURL(href);
  });
  const content = Children.map(children, (c) =>
    typeof c === "string" || typeof c === "number" ? <Text style={s.label}>{c}</Text> : c,
  );
  return (
    <View style={[{ alignSelf: "flex-start" }, style]}>
      {s.shadow && <View pointerEvents="none" style={s.shadow} testID={testID && `${testID}-shadow`} />}
      <Pressable
        testID={testID}
        accessibilityRole={kind === "link" ? "link" : "button"}
        accessibilityLabel={accessibilityLabel}
        accessibilityState={{ disabled: isDisabled }}
        disabled={isDisabled}
        onPress={press}
        onPressIn={() => setPressed(true)}
        onPressOut={() => setPressed(false)}
        style={s.container}
      >
        {content}
      </Pressable>
    </View>
  );
}
