import { renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useButton } from "./use-button.ts";

describe("useButton", () => {
  it("is a link when href is given", () => {
    expect(renderHook(() => useButton({ href: "/x" })).result.current.kind).toBe("link");
  });

  it("is a button without href", () => {
    expect(renderHook(() => useButton({})).result.current.kind).toBe("button");
  });

  it("drops the handler when disabled", () => {
    const fn = vi.fn();
    const { result } = renderHook(() => useButton({ disabled: true }));
    expect(result.current.isDisabled).toBe(true);
    expect(result.current.guard(fn)).toBeUndefined();
  });

  it("keeps the handler when enabled", () => {
    const fn = vi.fn();
    expect(renderHook(() => useButton({})).result.current.guard(fn)).toBe(fn);
  });
});
