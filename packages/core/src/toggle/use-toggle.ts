import { useEffect, useRef } from "react";
import { useToggleState } from "react-stately/useToggleState";
import { useFieldValidation } from "../field/use-field-validation.ts";
import type { ToggleOwnProps } from "./types.ts";

/**
 * The on/off state of a checkbox or switch plus its live validation. A thin wrapper over `useToggleState`.
 * Turning a required toggle back off marks it invalid (there is no blur to wait for on native).
 */
export function useToggle(
  o: Pick<ToggleOwnProps, "isSelected" | "defaultSelected" | "onChange" | "isReadOnly" | "isDisabled" | "isInvalid" | "isRequired" | "validate">,
) {
  const state = useToggleState({ isSelected: o.isSelected, defaultSelected: o.defaultSelected, onChange: o.onChange, isReadOnly: o.isReadOnly });
  const validation = useFieldValidation({
    value: state.isSelected,
    isInvalid: o.isInvalid,
    isRequired: o.isRequired,
    isDisabled: o.isDisabled,
    isReadOnly: o.isReadOnly,
    validate: o.validate,
    validationBehavior: "aria",
  });
  // `reveal` only counts on an empty toggle, so it runs once the user's own turn-off has rendered.
  const turnedOff = useRef(false);
  const { reveal } = validation;
  useEffect(() => {
    if (!turnedOff.current) return;
    turnedOff.current = false;
    if (!state.isSelected) reveal();
  });
  const toggle = () => {
    if (state.isSelected) turnedOff.current = true;
    state.toggle();
  };
  return {
    isSelected: state.isSelected,
    toggle,
    isDisabled: o.isDisabled ?? false,
    isReadOnly: o.isReadOnly ?? false,
    ...validation,
  };
}
