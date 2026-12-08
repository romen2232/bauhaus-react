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
  /**
   * Shown while the field is invalid, in place of the built-in message. A function receives the validation result.
   * Without it an invalid field still shows text: the `validate` message, "This field is required." for an empty
   * required field, or "This value is not valid."
   */
  errorMessage?: ReactNode | ((v: ValidationResult) => ReactNode);
  /**
   * Marks the label as required and announces it. A field left empty (blank or whitespace-only text, no selection, or
   * unchecked) is marked invalid with the text "This field is required." once the user leaves it, never on first render.
   * Web also marks it when its form is submitted and clears it on form reset. Native has no blur on every control:
   * it marks a select closed without a choice and a toggle turned back off; set `isInvalid` after your own submit to
   * mark the rest, and the required text appears by itself. It clears as soon as the field has a value, and a later
   * empty value needs a new blur or submit, so values your app clears (after a submit, say) show no error.
   * Disabled and read-only fields are never marked.
   * @default false
   */
  isRequired?: boolean;
  /** Forces the invalid state (`true`) or the valid state (`false`), for errors you detect yourself (a server response, say). It wins over `validate` and the required check. Leave it unset to let them decide. */
  isInvalid?: boolean;
  /**
   * Greys the field out, blocks input and removes it from the tab order.
   * @default false
   */
  isDisabled?: boolean;
  /**
   * `"aria"` only marks the field invalid; `"native"` also blocks form submission on web. Both show the error text under the field, never a browser bubble. Native accepts it and treats `"native"` like `"aria"`: there is no form to block.
   * @default "aria"
   */
  validationBehavior?: "aria" | "native";
  /** Web: posted with the form. Native: accepted, no effect. */
  name?: string;
};

export type FieldSlotRecipes = Recipe<"root" | "label" | "required" | "description" | "error" | "errorMarker">;
