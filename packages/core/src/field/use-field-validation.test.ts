import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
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
});
