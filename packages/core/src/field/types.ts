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
  /**
   * Visually hides the label; it stays the accessible name.
   * @default false
   */
  hideLabel?: boolean;
  /** Help text under the label, linked to the control for screen readers. */
  description?: ReactNode;
  /** Shown while the field is invalid, in place of the built-in validation message. A function receives the validation result. */
  errorMessage?: ReactNode | ((v: ValidationResult) => ReactNode);
  /**
   * Marks the label as required and announces it. An empty field is only reported as invalid on web with `validationBehavior="native"`. Otherwise check it yourself: with `validate` on text fields and toggles, or with `isInvalid` on a radio group or select, whose `validate` is not called while nothing is selected.
   * @default false
   */
  isRequired?: boolean;
  /** Forces the invalid state, for errors you detect yourself (a server response, say). Leave it unset to let `validate` decide. */
  isInvalid?: boolean;
  /**
   * Greys the field out, blocks input and removes it from the tab order.
   * @default false
   */
  isDisabled?: boolean;
  /**
   * `"aria"` only marks the field invalid; `"native"` also blocks form submission on web. Native accepts it and treats `"native"` like `"aria"`: there is no form to block.
   * @default "aria"
   */
  validationBehavior?: "aria" | "native";
  /** Web: posted with the form. Native: accepted, no effect. */
  name?: string;
};

export type FieldSlotRecipes = Recipe<"root" | "label" | "required" | "description" | "error" | "errorMarker">;
