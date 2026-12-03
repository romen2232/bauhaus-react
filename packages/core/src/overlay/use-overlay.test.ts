import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { useOverlay } from "./use-overlay.ts";

describe("useOverlay", () => {
  it("closes an uncontrolled overlay and reports it", () => {
    const onOpenChange = vi.fn();
    const { result } = renderHook(() => useOverlay({ defaultOpen: true, onOpenChange }));
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.close());
    expect(result.current.isOpen).toBe(false);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("keeps a controlled overlay open but reports the request", () => {
    const onOpenChange = vi.fn();
    const { result } = renderHook(() => useOverlay({ isOpen: true, onOpenChange }));
    act(() => result.current.close());
    expect(result.current.isOpen).toBe(true);
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it("opens and toggles", () => {
    const { result } = renderHook(() => useOverlay({}));
    act(() => result.current.open());
    expect(result.current.isOpen).toBe(true);
    act(() => result.current.toggle());
    expect(result.current.isOpen).toBe(false);
  });
});
