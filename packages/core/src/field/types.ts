import type { ReactNode } from "react";
// Private path: exact `react-stately` pin required (package.json); a caret range could move or rename it. Enforced by `pnpm lint:pins`.
import type { FormValidationState } from "react-stately/private/form/useFormValidationState";
import type { Recipe } from "../recipe/types.ts";

/** The result react-stately computes for a field (the DOM `ValidityState` is typed there). */
export type ValidationResult = FormValidationState["displayValidation"];
export type ValidationError = string | string[];

/** Props every form control shares, with no DOM types. */
export type FieldCommonProps = {
  /** Visible label. Every field has one. */
  label: ReactNode;
  /** Visually hides the label; it stays the accessible name. */
  hideLabel?: boolean;
  description?: ReactNode;
  errorMessage?: ReactNode | ((v: ValidationResult) => ReactNode);
  isRequired?: boolean;
  isInvalid?: boolean;
  isDisabled?: boolean;
  /** Native accepts it and treats `"native"` like `"aria"`: there is no form to block. */
  validationBehavior?: "aria" | "native";
  /** Web: posted with the form. Native: accepted, no effect. */
  name?: string;
};

export type FieldSlotRecipes = Recipe<"root" | "label" | "required" | "description" | "error" | "errorMarker">;
