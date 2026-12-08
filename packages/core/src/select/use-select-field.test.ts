import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { SELECT_CHEVRON, SELECT_EMPTY_TEXT, SELECT_PLACEHOLDER } from "./constants.ts";
import { FIELD_REQUIRED_TEXT } from "../field/required.ts";
import { useSelectField } from "./use-select-field.ts";

const items = [
  { id: "a", label: "One" },
  { id: "b", label: "Two", isDisabled: true },
  { id: "c", label: "Three" },
];

describe("select constants", () => {
  it("names the placeholder, the empty state and the chevron glyph", () => {
    expect(SELECT_PLACEHOLDER).toBe("Select an option");
    expect(SELECT_EMPTY_TEXT).toBe("No options");
    expect(SELECT_CHEVRON).toBe("▾");
  });
});

describe("useSelectField", () => {
  it("shows the placeholder while nothing is selected", () => {
    const { result } = renderHook(() => useSelectField({ items }));
    expect(result.current.isPlaceholder).toBe(true);
    expect(result.current.selectedItem).toBeNull();
  });

  it("treats a selectedKey that matches no item as no selection", () => {
    const { result } = renderHook(() => useSelectField({ items, selectedKey: "zz" }));
    expect(result.current.isPlaceholder).toBe(true);
    expect(result.current.selectedItem).toBeNull();
  });

  it("treats a null selectedKey as no selection", () => {
    const { result } = renderHook(() => useSelectField({ items, selectedKey: null }));
    expect(result.current.isPlaceholder).toBe(true);
  });

  it("returns the selected item for a known key", () => {
    const { result } = renderHook(() => useSelectField({ items, defaultSelectedKey: "c" }));
    expect(result.current.isPlaceholder).toBe(false);
    expect(result.current.selectedItem).toEqual({ id: "c", label: "Three" });
  });

  it("lists the disabled ids as disabled keys", () => {
    const { result } = renderHook(() => useSelectField({ items }));
    expect([...result.current.state.disabledKeys]).toEqual(["b"]);
  });

  it("selects, reports the string key, and closes the list", () => {
    const onSelectionChange = vi.fn();
    const { result } = renderHook(() => useSelectField({ items, onSelectionChange }));
    act(() => result.current.state.open());
    expect(result.current.state.isOpen).toBe(true);
    act(() => result.current.select("c"));
    expect(onSelectionChange).toHaveBeenLastCalledWith("c");
    expect(result.current.selectedItem?.label).toBe("Three");
    expect(result.current.state.isOpen).toBe(false);
  });

  it("ignores a disabled item", () => {
    const onSelectionChange = vi.fn();
    const { result } = renderHook(() => useSelectField({ items, onSelectionChange }));
    act(() => result.current.state.open());
    act(() => result.current.select("b"));
    expect(onSelectionChange).not.toHaveBeenCalled();
    expect(result.current.isPlaceholder).toBe(true);
    expect(result.current.state.isOpen).toBe(true);
  });

  it("keeps the given key when controlled and still reports the change", () => {
    const onSelectionChange = vi.fn();
    const { result } = renderHook(() => useSelectField({ items, selectedKey: "a", onSelectionChange }));
    act(() => result.current.select("c"));
    expect(onSelectionChange).toHaveBeenCalledWith("c");
    expect(result.current.selectedItem?.id).toBe("a");
  });

  it("opens with no items so the empty state is reachable", () => {
    const { result } = renderHook(() => useSelectField({ items: [] }));
    act(() => result.current.state.open());
    expect(result.current.state.isOpen).toBe(true);
  });

  it("runs validate on a chosen key and shows its message", () => {
    const { result } = renderHook(() => useSelectField({ items, validate: (k) => (k === "c" ? "Not three" : true) }));
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.select("c"));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe("Not three");
  });

  it("is invalid from isInvalid alone and hands a function message the result", () => {
    const { result } = renderHook(() => useSelectField({ items, isInvalid: true }));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText((v) => `invalid=${String(v.isInvalid)}`)).toBe("invalid=true");
  });

  it("marks a required select invalid when it closes without a choice, with the required text", () => {
    const { result } = renderHook(() => useSelectField({ items, isRequired: true }));
    act(() => result.current.state.open());
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.state.close());
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
    act(() => result.current.select("a"));
    expect(result.current.isInvalid).toBe(false);
  });

  it("shows the required text when the app forces isInvalid with no choice", () => {
    const { result } = renderHook(() => useSelectField({ items, isRequired: true, isInvalid: true }));
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
  });
});
