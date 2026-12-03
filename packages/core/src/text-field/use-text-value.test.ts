import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useTextValue } from "./use-text-value.ts";

describe("useTextValue", () => {
  it("keeps the given value when controlled and reports the change", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useTextValue({ value: "a", onChange }));
    act(() => result.current[1]("ab"));
    expect(onChange).toHaveBeenCalledWith("ab");
    expect(result.current[0]).toBe("a");
  });

  it("holds its own value when uncontrolled", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useTextValue({ defaultValue: "a", onChange }));
    expect(result.current[0]).toBe("a");
    act(() => result.current[1]("ab"));
    expect(result.current[0]).toBe("ab");
    expect(onChange).toHaveBeenCalledWith("ab");
  });

  it("starts empty with nothing given", () => {
    const { result } = renderHook(() => useTextValue({}));
    expect(result.current[0]).toBe("");
  });
});
