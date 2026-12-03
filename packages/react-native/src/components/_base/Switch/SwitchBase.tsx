import type { SwitchOwnProps, SwitchRecipe } from "@bauhaus/core";
import { View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ToggleField } from "../Toggle/ToggleField";
import { SwitchThumb } from "./SwitchThumb";

export type SwitchBaseProps = SwitchOwnProps & NativeViewExtras & { recipe: SwitchRecipe };

/** Internal: a switch. The track and thumb are hidden from screen readers; the row carries the role. */
export function SwitchBase({ recipe, ...props }: SwitchBaseProps) {
  return (
    <ToggleField
      {...props}
      role="switch"
      recipe={recipe}
      renderControl={({ checked, style }) => (
        <View testID={props.testID && `${props.testID}-track`} {...HIDDEN} style={style(recipe.track).container}>
          <SwitchThumb testID={props.testID && `${props.testID}-thumb`} recipe={recipe.thumb} checked={checked} />
        </View>
      )}
    />
  );
}
