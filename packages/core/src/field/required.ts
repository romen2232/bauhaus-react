import { useCallback, useRef, useState, type ReactNode } from "react";
import type { FieldCommonProps, ValidationError, ValidationResult } from "./types.ts";

/** Shown under a required field left empty, unless `errorMessage` or `validate` gives a message. */
export const FIELD_REQUIRED_TEXT = "This field is required.";
/** Shown under any other invalid field that has no message of its own, so an error is never colour only. */
export const FIELD_INVALID_TEXT = "This value is not valid.";

/** True for blank or whitespace-only text, no selection (`null`/`undefined`) and an unchecked toggle (`false`). */
export function isEmptyFieldValue(value: unknown): boolean {
  if (typeof value === "string") return value.trim() === "";
  return value === null || value === undefined || value === false;
}

/**
 * When a required field left empty is shown as invalid. It is not on first render: `reveal` it when the user leaves
 * the field (or submits its form), `reset` it when the form resets. `reveal` only counts while the field is empty and
 * editable at that moment, so an app that clears a value later (after a submit, a Clear button, a controlled toggle
 * set back to off) shows nothing. Once the field has a value the state clears, and a later empty value needs a new
 * `reveal`. Optional fields are never marked. A disabled or read-only field shows nothing, but a state revealed before
 * it was locked returns when it is editable again (an app disabling its form during a submit that then fails). Pass the
 * result as the validation hook's `isInvalid`: an explicit `isInvalid` (true or false) is returned as is and wins over
 * the automatic state.
 */
export function useRequiredField(o: { isRequired?: boolean; isDisabled?: boolean; isReadOnly?: boolean; isInvalid?: boolean; isEmpty: boolean }): {
  isInvalid: boolean | undefined;
  reveal: () => void;
  reset: () => void;
} {
  const [revealed, setRevealed] = useState(false);
  const locked = o.isDisabled === true || o.isReadOnly === true;
  // Read by `reveal`, which stays stable for event listeners: it judges the field as last rendered.
  const latest = useRef({ isEmpty: o.isEmpty, locked });
  latest.current = { isEmpty: o.isEmpty, locked };
  if (revealed && !o.isEmpty) setRevealed(false);
  const reveal = useCallback(() => {
    if (latest.current.isEmpty && !latest.current.locked) setRevealed(true);
  }, []);
  const reset = useCallback(() => setRevealed(false), []);
  const isMissing = revealed && o.isRequired === true && !locked && o.isEmpty;
  return { isInvalid: o.isInvalid ?? (isMissing ? true : undefined), reveal, reset };
}

const VALUE_MISSING: ValidationResult["validationDetails"] = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valueMissing: true,
  valid: false,
};

const VALID_RESULT: ValidationResult = { isInvalid: false, validationErrors: [], validationDetails: { ...VALUE_MISSING, valueMissing: false, valid: true } };

const messages = (e: ValidationError | true | null | undefined): string[] => (!e || e === true ? [] : Array.isArray(e) ? e : [e]);

/**
 * Gives every invalid result a message, so an error is never shown by colour alone. In order: the messages it already
 * has, the `validate` message, the required text for an empty required field, then the generic text.
 * The browser's own valueMissing message (web, `validationBehavior="native"`) is replaced by the required text, and
 * dropped once the field has a value, since the browser only re-checks on its next change event.
 */
export function resolveFieldValidation<T>(o: {
  validation: ValidationResult;
  value: T;
  validate?: (v: T) => ValidationError | true | null | undefined;
  isRequired?: boolean;
  isEmpty: boolean;
}): ValidationResult {
  const v = o.validation;
  if (!v.isInvalid) return v;
  const browserMissing = v.validationDetails.valueMissing && !v.validationDetails.customError;
  if (browserMissing && !o.isEmpty) return VALID_RESULT;
  if (!browserMissing && v.validationErrors.length > 0) return v;
  const own = o.validate && o.value != null ? messages(o.validate(o.value)) : [];
  if (own.length > 0) return { ...v, validationErrors: own };
  if (o.isRequired && o.isEmpty) return { isInvalid: true, validationErrors: [FIELD_REQUIRED_TEXT], validationDetails: VALUE_MISSING };
  return { ...v, validationErrors: [FIELD_INVALID_TEXT] };
}

const rendersNothing = (n: ReactNode) => n === undefined || n === null || n === false || n === "";

/** The error text to show: `errorMessage` (a node, or a function of the result) wins; otherwise the result's messages. */
export function fieldErrorText(m: FieldCommonProps["errorMessage"], validation: ValidationResult): ReactNode {
  const custom = typeof m === "function" ? m(validation) : m;
  return rendersNothing(custom) ? validation.validationErrors.join(" ") : custom;
}
