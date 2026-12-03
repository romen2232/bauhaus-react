import { useToggleState } from "react-stately/useToggleState";
import { useFieldValidation } from "../field/use-field-validation.ts";
import type { ToggleOwnProps } from "./types.ts";

/** The on/off state of a checkbox or switch plus its live validation. A thin wrapper over `useToggleState`. */
export function useToggle(o: Pick<ToggleOwnProps, "isSelected" | "defaultSelected" | "onChange" | "isReadOnly" | "isDisabled" | "isInvalid" | "validate">) {
  const state = useToggleState({ isSelected: o.isSelected, defaultSelected: o.defaultSelected, onChange: o.onChange, isReadOnly: o.isReadOnly });
  const validation = useFieldValidation({ value: state.isSelected, isInvalid: o.isInvalid, validate: o.validate, validationBehavior: "aria" });
  return {
    isSelected: state.isSelected,
    toggle: state.toggle,
    isDisabled: o.isDisabled ?? false,
    isReadOnly: o.isReadOnly ?? false,
    ...validation,
  };
}
