import type { ReactNode } from "react";
import { useControlledState } from "react-stately/useControlledState";
import { useRadioGroupState, type RadioGroupState } from "react-stately/useRadioGroupState";
import { fieldErrorText, isEmptyFieldValue, resolveFieldValidation, useRequiredField } from "../field/required.ts";
import type { FieldCommonProps, ValidationResult } from "../field/types.ts";
import type { RadioGroupOwnProps } from "./types.ts";

type Options = Pick<RadioGroupOwnProps, "value" | "defaultValue" | "onChange" | "orientation" | "isReadOnly" | "isDisabled" | "isInvalid" | "isRequired" | "validate" | "name">;

/**
 * The selected value of a radio group plus its live validation. A thin wrapper over `useRadioGroupState`.
 * A required group with no choice turns invalid once `reveal` is called, or when the app sets `isInvalid`.
 */
export function useRadioGroup(o: Options): {
  state: RadioGroupState;
  value: string | null;
  select: (value: string) => void;
  orientation: "vertical" | "horizontal";
  isDisabled: boolean;
  isReadOnly: boolean;
  isInvalid: boolean;
  validation: ValidationResult;
  errorText: (m: FieldCommonProps["errorMessage"]) => ReactNode;
  reveal: () => void;
  reset: () => void;
} {
  // The value is held here so the required rule can read it before react-stately computes validation.
  const [value, setValue] = useControlledState<string | null>(o.value, o.defaultValue ?? null, (v) => {
    if (v !== null) o.onChange?.(v);
  });
  const isEmpty = isEmptyFieldValue(value);
  const required = useRequiredField({ isRequired: o.isRequired, isDisabled: o.isDisabled, isReadOnly: o.isReadOnly, isInvalid: o.isInvalid, isEmpty });
  const state = useRadioGroupState({ ...o, value, onChange: setValue, isInvalid: required.isInvalid, validationBehavior: "aria" });
  const validation = resolveFieldValidation({ validation: state.displayValidation, value, validate: o.validate, isRequired: o.isRequired, isEmpty });
  const errorText = (m: FieldCommonProps["errorMessage"]): ReactNode => fieldErrorText(m, validation);
  return {
    /** The react-stately state; web hands it to `useRadio`. */
    state,
    value: state.selectedValue,
    select: state.setSelectedValue,
    orientation: o.orientation ?? "vertical",
    isDisabled: state.isDisabled,
    isReadOnly: state.isReadOnly,
    isInvalid: validation.isInvalid,
    validation,
    errorText,
    reveal: required.reveal,
    reset: required.reset,
  };
}
