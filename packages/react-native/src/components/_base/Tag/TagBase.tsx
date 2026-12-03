import type { SlotRecipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { View } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TagBaseProps = NativeViewExtras & { recipe: SlotRecipe; children: ReactNode };

/** Internal: a non-interactive micro label. Text children are labelled in the recipe's text style. */
export function TagBase({ recipe, style, testID, children }: TagBaseProps) {
  const s = toStyle(recipe, { pressed: false, reducedMotion: false });
  return (
    <View testID={testID} style={[s.container, style]}>
      {labelChildren(children, s.label)}
    </View>
  );
}
