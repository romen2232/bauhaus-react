import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FIELD_REQUIRED_TEXT } from "../field/required.ts";
import { useRadioGroup } from "./use-radio-group.ts";

describe("useRadioGroup", () => {
  it("holds its own value when uncontrolled and reports each change", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useRadioGroup({ defaultValue: "a", onChange }));
    expect(result.current.value).toBe("a");
    act(() => result.current.select("c"));
    expect(result.current.value).toBe("c");
    expect(onChange).toHaveBeenLastCalledWith("c");
  });

  it("has no value until one is chosen", () => {
    const { result } = renderHook(() => useRadioGroup({}));
    expect(result.current.value).toBeNull();
  });

  it("keeps the given value when controlled and still reports the change", () => {
    const onChange = vi.fn();
    const { result } = renderHook(() => useRadioGroup({ value: "a", onChange }));
    act(() => result.current.select("c"));
    expect(onChange).toHaveBeenCalledWith("c");
    expect(result.current.value).toBe("a");
  });

  it("ignores a selection when read-only or disabled", () => {
    const onChange = vi.fn();
    const ro = renderHook(() => useRadioGroup({ isReadOnly: true, onChange }));
    act(() => ro.result.current.select("a"));
    const dis = renderHook(() => useRadioGroup({ isDisabled: true, onChange }));
    act(() => dis.result.current.select("a"));
    expect(onChange).not.toHaveBeenCalled();
    expect(ro.result.current.isReadOnly).toBe(true);
    expect(dis.result.current.isDisabled).toBe(true);
  });

  it("defaults to a vertical orientation", () => {
    expect(renderHook(() => useRadioGroup({})).result.current.orientation).toBe("vertical");
    expect(renderHook(() => useRadioGroup({ orientation: "horizontal" })).result.current.orientation).toBe("horizontal");
  });

  it("runs validate on a chosen value (never on no value) and clears the error when another is chosen", () => {
    const { result } = renderHook(() => useRadioGroup({ validate: (v) => (v === "b" ? "Not b" : true) }));
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.select("b"));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe("Not b");
    act(() => result.current.select("a"));
    expect(result.current.isInvalid).toBe(false);
  });

  it("is invalid from isInvalid alone and hands a function message the result", () => {
    const { result } = renderHook(() => useRadioGroup({ isInvalid: true }));
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText((v) => `invalid=${String(v.isInvalid)}`)).toBe("invalid=true");
  });

  it("marks a required group with no choice once revealed, and clears it on a choice", () => {
    const { result } = renderHook(() => useRadioGroup({ isRequired: true }));
    expect(result.current.isInvalid).toBe(false);
    act(() => result.current.reveal());
    expect(result.current.isInvalid).toBe(true);
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
    act(() => result.current.select("a"));
    expect(result.current.isInvalid).toBe(false);
  });

  it("shows the required text when the app forces isInvalid with no choice", () => {
    const { result } = renderHook(() => useRadioGroup({ isRequired: true, isInvalid: true }));
    expect(result.current.errorText(undefined)).toBe(FIELD_REQUIRED_TEXT);
  });
});
