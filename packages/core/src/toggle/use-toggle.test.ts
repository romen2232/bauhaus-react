import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FIELD_REQUIRED_TEXT } from "../field/required.ts";
import { useToggle } from "./use-toggle.ts";

describe("useToggle", () => {
  it("holds its own state when uncontrolled and reports each toggle", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useToggle({ defaultSelected: false, onChange }));
    expect(result.current.isSelected).toBe(false);
    act(() => result.current.toggle());
    expect(result.current.isSelected).toBe(true);
    expect(onChange).toHaveBeenLastCalledWith(true);
    act(() => result.current.toggle());
    expect(result.current.isSelected).toBe(false);
    expect(onChange).toHaveBeenLastCalledWith(false);
  });

  it("keeps the given value when controlled and still reports the change", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useToggle({ isSelected: false, onChange }));
    act(() => result.current.toggle());
    expect(onChange).toHaveBeenCalledWith(true);
    expect(result.current.isSelected).toBe(false);
  });

  it("ignores a toggle when read-only", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useToggle({ isReadOnly: true, onChange }));
    act(() => result.current.toggle());
    expect(onChange).not.toHaveBeenCalled();
    expect(result.current.isSelected).toBe(false);
    expect(result.current.isReadOnly).toBe(true);
  });

  it("reports disabled and read-only as plain booleans", () => {
    const { result } = renderHook(() => useToggle({ isDisabled: true }));
    expect(result.current.isDisabled).toBe(true);
    expect(result.current.isReadOnly).toBe(false);
  });

  it("is invalid with the validate message and valid again once selected", () => {
    const { result } = renderHook(() => useToggle({ validate: (v) => (v ? true : "Accept first") }));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe("Accept first");
    act(() => result.current.toggle());
    expect(result.current.isInvalid).toBe(false);
  });

  it("is invalid from isInvalid alone and hands a function message the result", () => {
    const { result } = renderHook(() => useToggle({ isInvalid: true }));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText((v) => `invalid=${String(v.isInvalid)}`)).toBe("invalid=true");
  });

  it("marks a required toggle invalid once it is turned back off, with the required text", () => {
    const { result } = renderHook(() => useToggle({ isRequired: true }));
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.toggle());
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.toggle());
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
    act(() => result.current.toggle());
    expect(result.current.isInvalid).toBe(false);
  });

  it("does not mark a required toggle the app turns off", () => {
    const { result, rerender } = renderHook((p: { isSelected: boolean }) => useToggle({ isRequired: true, isSelected: p.isSelected }), { initialProps: { isSelected: true } });
    rerender({ isSelected: false });
    expect(result.current.isInvalid).toBe(false);
  });

  type Props = { isSelected: boolean; isReadOnly?: boolean; isDisabled?: boolean };
  const controlled = () =>
    renderHook((p: Props) => useToggle({ isRequired: true, ...p }), { initialProps: { isSelected: true } as Props });

  it("marks a turn-off the app commits after another render (a transition or an async confirm)", () => {
    const { result, rerender } = controlled();
    act(() => result.current.toggle());
    rerender({ isSelected: true });
    expect(result.current.isInvalid).toBe(false);
    rerender({ isSelected: false });
    expect(result.current.isInvalid).toBe(true);
  });

  it("marks a turn-off committed while the app still has the toggle disabled, once it is enabled", () => {
    const { result, rerender } = controlled();
    act(() => result.current.toggle());
    rerender({ isSelected: true, isDisabled: true });
    rerender({ isSelected: false, isDisabled: true });
    expect(result.current.isInvalid).toBe(false);
    rerender({ isSelected: false });
    expect(result.current.isInvalid).toBe(true);
  });

  it.each(["isReadOnly", "isDisabled"] as const)("forgets a rejected turn-off at the next press that turns nothing off (%s)", (lock) => {
    const { result, rerender } = controlled();
    act(() => result.current.toggle());
    rerender({ isSelected: true, [lock]: true });
    act(() => result.current.toggle());
    rerender({ isSelected: true });
    rerender({ isSelected: false });
    expect(result.current.isInvalid).toBe(false);
  });

  it("marks a user turn-off only once, so a later app turn-off stays unmarked", () => {
    const { result, rerender } = controlled();
    act(() => result.current.toggle());
    rerender({ isSelected: false });
    rerender({ isSelected: true });
    rerender({ isSelected: false });
    expect(result.current.isInvalid).toBe(false);
  });

  it("never marks a read-only required toggle", () => {
    const { result } = renderHook(() => useToggle({ isRequired: true, isReadOnly: true }));
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(false);
  });
});
