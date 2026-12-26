import { fieldHint, useToggle } from "@bauhaus/core";
import type { FieldSlotRecipes, Recipe, SlotRecipe, ToggleOwnProps } from "@bauhaus/core";
import type { ReactNode } from "react";
import { Pressable, View } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { FieldDescription, FieldError, FieldLabel } from "../Field";

export type ToggleStyles = (slot: SlotRecipe) => ReturnType<typeof toStyle>;

export type ToggleFieldProps = ToggleOwnProps &
  NativeViewExtras & {
    role: "checkbox" | "switch";
    recipe: FieldSlotRecipes & Recipe<"button" | "optionLabel">;
    /** Reads as `"mixed"` to screen readers and draws as checked; a press still toggles `isSelected`. */
    isIndeterminate?: boolean;
    /** Renders the control (box or track). It gets the style function for the current state. */
    renderControl: (c: { selected: boolean; checked: boolean; style: ToggleStyles }) => ReactNode;
  };

/**
 * Internal: the label, control, help text and error shared by Checkbox and Switch.
 * The whole row is one `Pressable`; RN has no `aria-describedby`, so the description and error go into its
 * `accessibilityHint`. `name`, `value` and `validationBehavior` are accepted and ignored (there is no form).
 * A required toggle turns invalid when a press turns it back off, also if a controlled app commits that later.
 */
export function ToggleField(p: ToggleFieldProps) {
  const { recipe, role, isIndeterminate = false } = p;
  const t = useToggle(p);
  const checked = t.isSelected || isIndeterminate;
  const state = { pressed: false, reducedMotion: false, checked, invalid: t.isInvalid, disabled: t.isDisabled };
  const style: ToggleStyles = (slot) => toStyle(slot, state);
  const error = t.isInvalid ? t.errorText(p.errorMessage) : undefined;
  const name = typeof p.label === "string" || typeof p.label === "number" ? `${p.label}${p.isRequired ? " (required)" : ""}` : undefined;
  return (
    <View testID={p.testID && `${p.testID}-root`} style={[style(recipe.root).container, p.style]}>
      <Pressable
        testID={p.testID}
        accessibilityRole={role}
        accessibilityLabel={name}
        accessibilityHint={fieldHint({ description: p.description, error, isInvalid: t.isInvalid })}
        accessibilityState={{ checked: isIndeterminate ? "mixed" : t.isSelected, disabled: t.isDisabled }}
        disabled={t.isDisabled}
        onPress={() => {
          if (!t.isDisabled) t.toggle();
        }}
        style={style(recipe.button).container}
      >
        {p.renderControl({ selected: t.isSelected, checked, style })}
        <FieldLabel
          // Without this a long label keeps its full width and runs off the screen.
          styles={{ label: { ...style(recipe.optionLabel), label: { ...style(recipe.optionLabel).label, flexShrink: 1 } }, required: style(recipe.required) }} hideLabel={p.hideLabel} isRequired={p.isRequired}>
          {p.label}
        </FieldLabel>
      </Pressable>
      <FieldDescription styles={style(recipe.description)}>{p.description}</FieldDescription>
      {t.isInvalid ? (
        <FieldError styles={{ error: style(recipe.error), errorMarker: style(recipe.errorMarker) }} marker={recipe.errorMarker.box.bg !== undefined}>
          {error}
        </FieldError>
      ) : null}
    </View>
  );
}
