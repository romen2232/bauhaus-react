import type { ReactNode } from "react";
// Private path: exact `react-stately` pin required (package.json); a caret range could move or rename it. Enforced by `pnpm lint:pins`.
import { useFormValidationState } from "react-stately/private/form/useFormValidationState";
import type { FieldCommonProps, ValidationError, ValidationResult } from "./types.ts";

/** Validates a field value as it changes. A thin wrapper over react-stately's form validation state. */
export function useFieldValidation<T>(o: {
  value: T;
  isInvalid?: boolean;
  validate?: (v: T) => ValidationError | true | null | undefined;
  validationBehavior?: "aria" | "native";
}): { isInvalid: boolean; validation: ValidationResult; errorText: (m: FieldCommonProps["errorMessage"]) => ReactNode } {
  const state = useFormValidationState<T>({
    value: o.value,
    isInvalid: o.isInvalid,
    validate: o.validate,
    validationBehavior: o.validationBehavior ?? "aria",
  });
  const validation = state.displayValidation;
  const errorText = (m: FieldCommonProps["errorMessage"]): ReactNode =>
    typeof m === "function" ? m(validation) : (m ?? validation.validationErrors.join(" "));
  return { isInvalid: validation.isInvalid, validation, errorText };
}
