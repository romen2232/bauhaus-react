import type { ReactNode } from "react";
import { useRadioGroupState, type RadioGroupState } from "react-stately/useRadioGroupState";
import type { FieldCommonProps, ValidationResult } from "../field/types.ts";
import type { RadioGroupOwnProps } from "./types.ts";

type Options = Pick<RadioGroupOwnProps, "value" | "defaultValue" | "onChange" | "orientation" | "isReadOnly" | "isDisabled" | "isInvalid" | "isRequired" | "validate" | "name">;

/** The selected value of a radio group plus its live validation. A thin wrapper over `useRadioGroupState`. */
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
} {
  const state = useRadioGroupState({ ...o, validationBehavior: "aria" });
  const validation: ValidationResult = state.displayValidation;
  const errorText = (m: FieldCommonProps["errorMessage"]): ReactNode => (typeof m === "function" ? m(validation) : (m ?? validation.validationErrors.join(" ")));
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
  };
}
