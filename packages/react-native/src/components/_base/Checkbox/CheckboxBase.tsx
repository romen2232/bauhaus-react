import { CHECKBOX_GLYPH } from "@bauhaus/core";
import type { CheckboxOwnProps, CheckboxRecipe } from "@bauhaus/core";
import { Text, View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ToggleField } from "../Toggle/ToggleField";

export type CheckboxBaseProps = CheckboxOwnProps & NativeViewExtras & { recipe: CheckboxRecipe };

/** Internal: a checkbox. The box and its mark are hidden from screen readers; the row carries the role. */
export function CheckboxBase({ recipe, ...props }: CheckboxBaseProps) {
  return (
    <ToggleField
      {...props}
      role="checkbox"
      recipe={recipe}
      renderControl={({ selected, style }) => {
        const box = style(recipe.box);
        const mark = style(recipe.indicator);
        const glyph = props.isIndeterminate ? CHECKBOX_GLYPH.indeterminate : selected ? CHECKBOX_GLYPH.selected : null;
        // Text colour does not inherit across Views, so the mark takes the colour the checked box sets.
        return (
          <View testID={props.testID && `${props.testID}-box`} {...HIDDEN} style={box.container}>
            <Text style={[mark.label, box.label.color ? { color: box.label.color } : null]}>{glyph}</Text>
          </View>
        );
      }}
    />
  );
}
