import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { TabItem } from "./types.ts";
import { useTabs } from "./use-tabs.ts";

const items: TabItem[] = [
  { id: "a", title: "One", content: "1", disabled: true },
  { id: "b", title: "Two", content: "2" },
  { id: "c", title: "Three", content: "3" },
];

describe("useTabs", () => {
  it("starts on the first enabled tab", () => {
    const { result } = renderHook(() => useTabs({ items }));
    expect(result.current.selectedItem?.id).toBe("b");
  });
  it("honours defaultSelectedKey and reports changes as strings", () => {
    const onSelectionChange = vi.fn();
    const { result } = renderHook(() => useTabs({ items, defaultSelectedKey: "b", onSelectionChange }));
    act(() => result.current.state.setSelectedKey("c"));
    expect(onSelectionChange).toHaveBeenCalledWith("c");
    expect(result.current.selectedItem?.id).toBe("c");
  });
  it("falls back to the first enabled tab when selectedKey is unknown", () => {
    const { result } = renderHook(() => useTabs({ items, selectedKey: "zz" }));
    expect(result.current.selectedItem?.id).toBe("b");
  });
  it("lists the disabled ids", () => {
    const { result } = renderHook(() => useTabs({ items }));
    expect([...result.current.state.disabledKeys]).toEqual(["a"]);
  });
  it("a controlled key ignores selection until the parent changes it", () => {
    const { result } = renderHook(() => useTabs({ items, selectedKey: "b" }));
    act(() => result.current.state.setSelectedKey("c"));
    expect(result.current.selectedItem?.id).toBe("b");
  });
});
