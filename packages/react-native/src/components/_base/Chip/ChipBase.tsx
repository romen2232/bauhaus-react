import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { View } from "react-native";
import { toStyles } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type ChipBaseProps = NativeViewExtras & { recipe: Recipe<"root" | "icon">; icon?: ReactNode; children: ReactNode };

/** Internal: non-interactive metadata pill. The icon is decorative and hidden from screen readers. */
export function ChipBase({ recipe, icon, style, testID, children }: ChipBaseProps) {
  const s = toStyles(recipe, { pressed: false, reducedMotion: false });
  return (
    <View testID={testID} style={[s.root.container, style]}>
      {icon != null && icon !== false && (
        <View {...HIDDEN} testID={testID && `${testID}-icon`} style={s.icon.container}>
          {labelChildren(icon, s.root.label)}
        </View>
      )}
      {labelChildren(children, s.root.label)}
    </View>
  );
}
