import type { ReactNode } from "react";
// Private path: exact `react-stately` pin required (package.json); a caret range could move or rename it. Enforced by `pnpm lint:pins`.
import { useFormValidationState } from "react-stately/private/form/useFormValidationState";
import { fieldErrorText, isEmptyFieldValue, resolveFieldValidation, useRequiredField } from "./required.ts";
import type { FieldCommonProps, ValidationError, ValidationResult } from "./types.ts";

/**
 * Validates a field value as it changes. A thin wrapper over react-stately's form validation state that adds the
 * required rule: an empty required field turns invalid once `reveal` is called (the platform calls it when the user
 * leaves the field). Every invalid result carries a message (see `resolveFieldValidation`).
 */
export function useFieldValidation<T>(o: {
  value: T;
  isInvalid?: boolean;
  isRequired?: boolean;
  isDisabled?: boolean;
  isReadOnly?: boolean;
  validate?: (v: T) => ValidationError | true | null | undefined;
  validationBehavior?: "aria" | "native";
}): {
  isInvalid: boolean;
  validation: ValidationResult;
  errorText: (m: FieldCommonProps["errorMessage"]) => ReactNode;
  reveal: () => void;
  reset: () => void;
} {
  const isEmpty = isEmptyFieldValue(o.value);
  const required = useRequiredField({ isRequired: o.isRequired, isDisabled: o.isDisabled, isReadOnly: o.isReadOnly, isInvalid: o.isInvalid, isEmpty });
  const state = useFormValidationState<T>({
    value: o.value,
    isInvalid: required.isInvalid,
    validate: o.validate,
    validationBehavior: o.validationBehavior ?? "aria",
  });
  const validation = resolveFieldValidation({ validation: state.displayValidation, value: o.value, validate: o.validate, isRequired: o.isRequired, isEmpty });
  const errorText = (m: FieldCommonProps["errorMessage"]): ReactNode => fieldErrorText(m, validation);
  return { isInvalid: validation.isInvalid, validation, errorText, reveal: required.reveal, reset: required.reset };
}
