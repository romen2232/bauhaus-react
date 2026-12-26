import type { SlotRecipe, TextFieldOwnProps } from "@bauhaus/core";
import { fieldHint, useFieldValidation, useTextValue } from "@bauhaus/core";
import type { FieldSlotRecipes, Recipe } from "@bauhaus/core";
import { text } from "@bauhaus/tokens";
import { useState } from "react";
import { TextInput, View } from "react-native";
import type { TextInputProps } from "react-native";
import { toStyle } from "../../../adapter/to-style";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { autoCompleteFor } from "../../../lib/text-input-props";
import { FieldDescription, FieldError, FieldLabel } from "../Field";
import { outlineRadius } from "./outline-radius";

/** A text field or text area recipe, with the input slot under one name. */
export type TextInputRecipe = FieldSlotRecipes & Recipe<"control" | "input"> & { bar?: SlotRecipe };

export type TextInputFieldProps = Omit<TextFieldOwnProps, "type"> &
  NativeTextInputExtras & {
    recipe: TextInputRecipe;
    /** Props that make this a text area or a typed input (keyboard, `multiline`, rows). */
    inputProps?: TextInputProps;
    /** Text area only: visible rows, which set the minimum height. */
    rows?: number;
  };

/**
 * Internal: the label, input, help text and error shared by TextField and TextArea.
 * RN has no `aria-describedby`, so the description and error also go into the input's `accessibilityHint`.
 * `name` and `validationBehavior` are accepted and ignored (there is no form); validation is always live.
 * A required field left empty turns invalid when it loses focus.
 */
export function TextInputField(p: TextInputFieldProps) {
  const { recipe, inputProps, rows, isDisabled = false, isReadOnly = false } = p;
  const [value, setValue] = useTextValue({ value: p.value, defaultValue: p.defaultValue, onChange: p.onChange });
  const { isInvalid, errorText, reveal } = useFieldValidation({
    value,
    isInvalid: p.isInvalid,
    isRequired: p.isRequired,
    isDisabled,
    isReadOnly,
    validate: p.validate,
    validationBehavior: "aria",
  });
  const [focused, setFocused] = useState(false);
  const state = { pressed: false, reducedMotion: false, focused, invalid: isInvalid, disabled: isDisabled };
  const s = (slot: SlotRecipe, extra?: { placeholder: true }) => toStyle(slot, { ...state, ...extra });
  const input = s(recipe.input);
  // The focus outline goes on the box around the input: added to a TextInput, Android drops its padding.
  const { outlineWidth, outlineColor, ...box } = input.container;
  const control = s(recipe.control).container;
  const outline = { outlineWidth, outlineColor, ...outlineRadius(input.container, control) };
  const error = isInvalid ? errorText(p.errorMessage) : undefined;
  const name = typeof p.label === "string" || typeof p.label === "number" ? `${p.label}${p.isRequired ? " (required)" : ""}` : undefined;
  const lineHeight = input.label.lineHeight ?? text.base.line;
  const padding = typeof input.container.paddingVertical === "number" ? input.container.paddingVertical * 2 : 0;
  const rowsStyle = rows === undefined ? undefined : { minHeight: rows * lineHeight + padding, textAlignVertical: "top" as const };
  return (
    <View testID={p.testID} style={[s(recipe.root).container, p.style]}>
      <FieldLabel styles={{ label: s(recipe.label), required: s(recipe.required) }} hideLabel={p.hideLabel} isRequired={p.isRequired}>
        {p.label}
      </FieldLabel>
      <View testID={p.testID && `${p.testID}-control`} style={[control, outline]}>
        {recipe.bar && isInvalid ? <View testID={p.testID && `${p.testID}-bar`} {...HIDDEN} style={s(recipe.bar).container} /> : null}
        <TextInput
          {...inputProps}
          {...(p.inputMode && { inputMode: p.inputMode })}
          {...(p.autoCapitalize && { autoCapitalize: p.autoCapitalize })}
          {...(p.onSubmit && { returnKeyType: "done" as const, submitBehavior: "submit" as const, onSubmitEditing: () => p.onSubmit?.(value) })}
          testID={p.testID && `${p.testID}-input`}
          value={value}
          onChangeText={setValue}
          placeholder={p.placeholder}
          placeholderTextColor={s(recipe.input, { placeholder: true }).label.color}
          editable={!isDisabled && !isReadOnly}
          autoComplete={autoCompleteFor(p.autoComplete)}
          accessibilityLabel={name}
          accessibilityHint={fieldHint({ description: p.description, error, isInvalid })}
          accessibilityState={{ disabled: isDisabled }}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            reveal();
            p.onBlur?.();
          }}
          style={[box, input.label, rows === undefined ? { paddingVertical: 0 } : rowsStyle, p.inputStyle]}
        />
      </View>
      <FieldDescription styles={s(recipe.description)}>{p.description}</FieldDescription>
      {isInvalid ? (
        <FieldError styles={{ error: s(recipe.error), errorMarker: s(recipe.errorMarker) }} marker={recipe.errorMarker.box.bg !== undefined}>
          {error}
        </FieldError>
      ) : null}
    </View>
  );
}
