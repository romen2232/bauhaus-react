import { renderHook } from "@testing-library/react";
import { act, renderHook as render } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FIELD_INVALID_TEXT, FIELD_REQUIRED_TEXT } from "./required.ts";
import { useFieldValidation } from "./use-field-validation.ts";

describe("useFieldValidation", () => {
  it("is invalid with the validate message", () => {
    const { result } = renderHook(() => useFieldValidation({ value: "", validate: (v: string) => (v ? true : "Required") }));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe("Required");
  });

  it("is valid when validate returns true", () => {
    const { result } = renderHook(() => useFieldValidation({ value: "x", validate: (v: string) => (v ? true : "Required") }));
    expect(result.current.isInvalid).toBe(false);
    expect(result.current.validation.validationErrors).toEqual([]);
  });

  it("is invalid from isInvalid alone", () => {
    const { result } = renderHook(() => useFieldValidation({ value: "x", isInvalid: true }));
    expect(result.current.isInvalid).toBe(true);
  });

  it("is valid with nothing to check", () => {
    const { result } = renderHook(() => useFieldValidation({ value: "x" }));
    expect(result.current.isInvalid).toBe(false);
  });

  it("hands the ValidationResult to a function errorMessage", () => {
    const { result } = renderHook(() => useFieldValidation({ value: "", validate: (v: string) => (v ? true : ["A", "B"]) }));
    const fn = vi.fn(() => "custom");
    expect(result.current.errorText(fn)).toBe("custom");
    expect(fn).toHaveBeenCalledWith(result.current.validation);
    expect(result.current.errorText("Node")).toBe("Node");
    expect(result.current.errorText(undefined)).toBe("A B");
  });

  it("marks a required empty field only once revealed, with the required text", () => {
    const { result } = render(() => useFieldValidation({ value: " ", isRequired: true }));
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
  });

  it("never marks a disabled required field", () => {
    const { result } = render(() => useFieldValidation({ value: "", isRequired: true, isDisabled: true }));
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(false);
  });

  it("shows the required text when the app forces isInvalid on an empty required field", () => {
    const { result } = render(() => useFieldValidation({ value: "", isRequired: true, isInvalid: true }));
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
  });

  it("shows the generic text for any other invalid field without a message", () => {
    const { result } = render(() => useFieldValidation({ value: "x", isInvalid: true }));
    expect(result.current.errorText(undefined)).toBe(FIELD_INVALID_TEXT);
  });
});
