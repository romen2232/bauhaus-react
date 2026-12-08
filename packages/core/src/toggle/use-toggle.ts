import { useEffect, useRef } from "react";
import { useToggleState } from "react-stately/useToggleState";
import { useFieldValidation } from "../field/use-field-validation.ts";
import type { ToggleOwnProps } from "./types.ts";

/**
 * The on/off state of a checkbox or switch plus its live validation. A thin wrapper over `useToggleState`.
 * Turning a required toggle back off marks it invalid (there is no blur to wait for on native). A controlled app may
 * commit that turn-off later (a transition, an async confirm): the press is remembered until the value goes off or the
 * next press. So an app that rejects a turn-off and later sets the value off on its own is marked too.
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
  // `reveal` only counts on an empty, editable toggle, so it waits until the user's own turn-off has rendered as one.
  const turningOff = useRef(false);
  const locked = o.isDisabled === true || o.isReadOnly === true;
  const { reveal } = validation;
  useEffect(() => {
    if (!turningOff.current || state.isSelected || locked) return;
    turningOff.current = false;
    reveal();
  });
  const toggle = () => {
    turningOff.current = state.isSelected && !locked;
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
