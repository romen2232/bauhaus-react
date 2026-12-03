import { useButton } from "@bauhaus/core";
import type { ButtonOwnProps, SlotRecipe } from "@bauhaus/core";
import { useState } from "react";
import { Pressable, View } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import { useLinkPress } from "../../../lib/use-link-press";
import type { NativeButtonExtras } from "./types";

export type ButtonBaseProps = ButtonOwnProps & NativeButtonExtras & { recipe: SlotRecipe };

/**
 * Internal: renders a recipe as a Pressable. Pressed shows the web hover visuals; `href` opens the URL.
 * `style` applies to the outer wrapper (layout: margin, alignSelf, flex), not to the visible surface.
 * Text children are labelled; a custom <Text> child must set its own colour.
 */
export function ButtonBase({ recipe, disabled, href, onPress, style, testID, accessibilityLabel, children }: ButtonBaseProps) {
  const { kind, isDisabled } = useButton({ disabled, href });
  const [pressed, setPressed] = useState(false);
  const reducedMotion = useReducedMotion();
  const s = toStyle(recipe, { pressed, reducedMotion });
  const press = useLinkPress({ href, onPress, disabled: isDisabled });
  const content = labelChildren(children, s.label);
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
