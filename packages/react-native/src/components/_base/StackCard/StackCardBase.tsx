import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { View } from "react-native";
import { toStyles } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import { Ground } from "../../../lib/ground";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type StackCardBaseProps = NativeViewExtras & {
  recipe: Recipe<"root" | "spine" | "body" | "action">;
  action?: ReactNode;
  children?: ReactNode;
};

/** Internal: a list-item card with a decorative spine edge and an optional trailing action. */
export function StackCardBase({ recipe, action, style, testID, children }: StackCardBaseProps) {
  const s = toStyles(recipe, { pressed: false, reducedMotion: false });
  const label = { color: s.root.label.color };
  return (
    <View testID={testID} style={[s.root.container, style]}>
      <Ground color={s.root.label.color}>
      <View {...HIDDEN} testID={testID && `${testID}-spine`} style={s.spine.container} />
      <View testID={testID && `${testID}-body`} style={s.body.container}>
        {labelChildren(children, [label, s.body.label])}
      </View>
      {action !== undefined && (
        <View testID={testID && `${testID}-action`} style={s.action.container}>
          {labelChildren(action, [label, s.body.label])}
        </View>
      )}
      </Ground>
    </View>
  );
}
