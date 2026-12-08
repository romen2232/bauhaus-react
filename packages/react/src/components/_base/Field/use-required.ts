import { isEmptyFieldValue, resolveFieldValidation, useRequiredField } from "@bauhaus/core";
import type { ValidationError, ValidationResult } from "@bauhaus/core";
import { useEffect, type RefObject } from "react";

/**
 * Internal: the web half of the required rule (the rule itself lives in core). An empty required field turns invalid
 * once `reveal` runs (the component calls it when focus leaves the control) or when its form is submitted, including a
 * submit the browser blocks (`validationBehavior="native"`). Each only counts while the field is empty and editable at
 * that moment, so an app clearing values in its submit handler shows nothing. A form reset hides it again.
 * `ref` is any element that contains the field's form controls; pass `isInvalid` on to the react-aria hook and
 * `resolve` its validation result so an invalid field always has a message.
 */
export function useRequired<T>(o: {
  ref: RefObject<HTMLElement | null>;
  value: T;
  isEmpty?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  isInvalid?: boolean;
  validate?: (v: T) => ValidationError | true | null | undefined;
}): { isInvalid: boolean | undefined; reveal: () => void; resolve: (v: ValidationResult) => ValidationResult } {
  const isEmpty = o.isEmpty ?? isEmptyFieldValue(o.value);
  const { isInvalid, reveal, reset } = useRequiredField({ isRequired: o.isRequired, isDisabled: o.isDisabled, isReadOnly: o.isReadOnly, isInvalid: o.isInvalid, isEmpty });
  const { ref } = o;
  useEffect(() => {
    const field = ref.current;
    const form = field?.closest("form");
    if (!field || !form) return;
    // `invalid` does not bubble, so it is caught on the way down and kept to this field's own controls.
    const onInvalid = (e: Event) => {
      if (e.target instanceof Node && field.contains(e.target)) reveal();
    };
    form.addEventListener("submit", reveal);
    form.addEventListener("invalid", onInvalid, true);
    form.addEventListener("reset", reset);
    return () => {
      form.removeEventListener("submit", reveal);
      form.removeEventListener("invalid", onInvalid, true);
      form.removeEventListener("reset", reset);
    };
  }, [ref, reveal, reset]);
  const resolve = (validation: ValidationResult) =>
    resolveFieldValidation({ validation, value: o.value, validate: o.validate, isRequired: o.isRequired, isEmpty });
  return { isInvalid, reveal, resolve };
}
