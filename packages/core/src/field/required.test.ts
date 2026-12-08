import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FIELD_INVALID_TEXT, FIELD_REQUIRED_TEXT, fieldErrorText, isEmptyFieldValue, resolveFieldValidation, useRequiredField } from "./required.ts";
import type { ValidationResult } from "./types.ts";

const VALID = {
  badInput: false,
  customError: false,
  patternMismatch: false,
  rangeOverflow: false,
  rangeUnderflow: false,
  stepMismatch: false,
  tooLong: false,
  tooShort: false,
  typeMismatch: false,
  valueMissing: false,
  valid: true,
};
const valid: ValidationResult = { isInvalid: false, validationErrors: [], validationDetails: VALID };
const controlled: ValidationResult = { isInvalid: true, validationErrors: [], validationDetails: { ...VALID, customError: true, valid: false } };

describe("isEmptyFieldValue", () => {
  it("treats blank text, no selection and off as empty", () => {
    for (const v of ["", "   ", "\n\t", null, undefined, false]) expect(isEmptyFieldValue(v)).toBe(true);
  });

  it("treats text, a selection and on as filled", () => {
    for (const v of ["a", " a ", "0", true]) expect(isEmptyFieldValue(v)).toBe(false);
  });
});

describe("useRequiredField", () => {
  const setup = (o: { isRequired?: boolean; isDisabled?: boolean; isReadOnly?: boolean; isInvalid?: boolean; isEmpty: boolean }) =>
    renderHook((p: typeof o) => useRequiredField(p), { initialProps: o });

  it("is not invalid on first render", () => {
    const { result } = setup({ isRequired: true, isEmpty: true });
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("is invalid once revealed while empty", () => {
    const { result } = setup({ isRequired: true, isEmpty: true });
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(true);
  });

  it("clears as soon as the field has a value", () => {
    const { result, rerender } = setup({ isRequired: true, isEmpty: true });
    act(() => result.current.reveal());
    rerender({ isRequired: true, isEmpty: false });
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("clears on reset until revealed again", () => {
    const { result } = setup({ isRequired: true, isEmpty: true });
    act(() => result.current.reveal());
    act(() => result.current.reset());
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("never marks an optional or disabled field", () => {
    const optional = setup({ isEmpty: true });
    act(() => optional.result.current.reveal());
    expect(optional.result.current.isInvalid).toBeUndefined();
    const disabled = setup({ isRequired: true, isDisabled: true, isEmpty: true });
    act(() => disabled.result.current.reveal());
    expect(disabled.result.current.isInvalid).toBeUndefined();
  });

  it("lets an explicit isInvalid win, true or false", () => {
    const off = setup({ isRequired: true, isEmpty: true, isInvalid: false });
    act(() => off.result.current.reveal());
    expect(off.result.current.isInvalid).toBe(false);
    const on = setup({ isRequired: true, isEmpty: false, isInvalid: true });
    expect(on.result.current.isInvalid).toBe(true);
  });

  it("ignores a reveal while the field has a value, so an app clearing it later shows nothing", () => {
    const { result, rerender } = setup({ isRequired: true, isEmpty: false });
    act(() => result.current.reveal());
    rerender({ isRequired: true, isEmpty: true });
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("needs a new reveal once the field has had a value", () => {
    const { result, rerender } = setup({ isRequired: true, isEmpty: true });
    act(() => result.current.reveal());
    rerender({ isRequired: true, isEmpty: false });
    rerender({ isRequired: true, isEmpty: true });
    expect(result.current.isInvalid).toBeUndefined();
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(true);
  });

  it("never marks a read-only field", () => {
    const { result } = setup({ isRequired: true, isReadOnly: true, isEmpty: true });
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("ignores a reveal while disabled or read-only, so enabling the field shows nothing", () => {
    for (const lock of [{ isDisabled: true }, { isReadOnly: true }]) {
      const { result, rerender } = setup({ isRequired: true, isEmpty: true, ...lock });
      act(() => result.current.reveal());
      rerender({ isRequired: true, isEmpty: true });
      expect(result.current.isInvalid).toBeUndefined();
    }
  });

  it("keeps the error through a disabled or read-only spell, as while a submit is pending", () => {
    for (const lock of [{ isDisabled: true }, { isReadOnly: true }]) {
      const { result, rerender } = setup({ isRequired: true, isEmpty: true });
      act(() => result.current.reveal());
      rerender({ isRequired: true, isEmpty: true, ...lock });
      expect(result.current.isInvalid).toBeUndefined();
      rerender({ isRequired: true, isEmpty: true });
      expect(result.current.isInvalid).toBe(true);
    }
  });

  it("drops the error when the field gets a value while disabled", () => {
    const { result, rerender } = setup({ isRequired: true, isEmpty: true });
    act(() => result.current.reveal());
    rerender({ isRequired: true, isDisabled: true, isEmpty: false });
    rerender({ isRequired: true, isEmpty: true });
    expect(result.current.isInvalid).toBeUndefined();
  });

  it("keeps reveal and reset stable across renders", () => {
    const { result, rerender } = setup({ isRequired: true, isEmpty: true });
    const { reveal, reset } = result.current;
    rerender({ isRequired: true, isEmpty: false });
    expect(result.current.reveal).toBe(reveal);
    expect(result.current.reset).toBe(reset);
  });
});

describe("resolveFieldValidation", () => {
  it("leaves a valid result alone", () => {
    expect(resolveFieldValidation({ validation: valid, value: "", isRequired: true, isEmpty: true })).toBe(valid);
  });

  it("gives an empty required field the required text and valueMissing", () => {
    const r = resolveFieldValidation({ validation: controlled, value: "", isRequired: true, isEmpty: true });
    expect(r.isInvalid).toBe(true);
    expect(r.validationErrors).toEqual([FIELD_REQUIRED_TEXT]);
    expect(r.validationDetails.valueMissing).toBe(true);
  });

  it("gives any other invalid field the generic text", () => {
    const r = resolveFieldValidation({ validation: controlled, value: "x", isRequired: true, isEmpty: false });
    expect(r.validationErrors).toEqual([FIELD_INVALID_TEXT]);
  });

  it("keeps the messages it already has", () => {
    const v = { ...controlled, validationErrors: ["Taken"] };
    expect(resolveFieldValidation({ validation: v, value: "", isRequired: true, isEmpty: true })).toBe(v);
  });

  it("prefers the validate message over the required text", () => {
    const r = resolveFieldValidation({ validation: controlled, value: "", validate: () => "Pick a name", isRequired: true, isEmpty: true });
    expect(r.validationErrors).toEqual(["Pick a name"]);
  });

  it("does not call validate with no value", () => {
    const validate = vi.fn(() => "Nope");
    const r = resolveFieldValidation({ validation: controlled, value: null, validate, isRequired: true, isEmpty: true });
    expect(validate).not.toHaveBeenCalled();
    expect(r.validationErrors).toEqual([FIELD_REQUIRED_TEXT]);
  });

  it("replaces the browser's valueMissing message with the required text", () => {
    const browser: ValidationResult = { isInvalid: true, validationErrors: ["Please fill out this field."], validationDetails: { ...VALID, valueMissing: true, valid: false } };
    const r = resolveFieldValidation({ validation: browser, value: "", isRequired: true, isEmpty: true });
    expect(r.validationErrors).toEqual([FIELD_REQUIRED_TEXT]);
  });

  it("drops a stale browser valueMissing once the field has a value", () => {
    const browser: ValidationResult = { isInvalid: true, validationErrors: ["Please fill out this field."], validationDetails: { ...VALID, valueMissing: true, valid: false } };
    expect(resolveFieldValidation({ validation: browser, value: "x", isRequired: true, isEmpty: false }).isInvalid).toBe(false);
  });
});

describe("fieldErrorText", () => {
  const v: ValidationResult = { ...controlled, validationErrors: ["A", "B"] };

  it("joins the messages without an errorMessage", () => {
    expect(fieldErrorText(undefined, v)).toBe("A B");
  });

  it("lets errorMessage override them, as a node or a function", () => {
    expect(fieldErrorText("Custom", v)).toBe("Custom");
    const fn = vi.fn(() => "From fn");
    expect(fieldErrorText(fn, v)).toBe("From fn");
    expect(fn).toHaveBeenCalledWith(v);
  });

  it("falls back to the messages when errorMessage renders nothing", () => {
    expect(fieldErrorText("", v)).toBe("A B");
    expect(fieldErrorText(() => null, v)).toBe("A B");
  });
});
