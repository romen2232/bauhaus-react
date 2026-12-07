import { color, text } from "@bauhaus/tokens";
import { SOFT_HEX } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { CheckboxSoft } from "./CheckboxSoft";

const control = () => screen.getByTestId("cb");
const state = () => control().props.accessibilityState;
const box = () => StyleSheet.flatten(screen.getByTestId("cb-box", { includeHiddenElements: true }).props.style);

describe("CheckboxSoft", () => {
  it("is an indeterminate checkbox that reports mixed and presses to true (Review Focus 5)", async () => {
    const onChange = jest.fn();
    await render(<CheckboxSoft label="All" isIndeterminate onChange={onChange} testID="cb" />);
    expect(control().props.accessibilityRole).toBe("checkbox");
    expect(state().checked).toBe("mixed");
    await fireEvent.press(control());
    expect(onChange).toHaveBeenCalledWith(true);
    expect(screen.getByText("—", { includeHiddenElements: true })).toBeTruthy();
  });

  it("toggles when uncontrolled", async () => {
    const onChange = jest.fn();
    await render(<CheckboxSoft label="Agree" onChange={onChange} testID="cb" />);
    expect(state().checked).toBe(false);
    await fireEvent.press(control());
    expect(state().checked).toBe(true);
    expect(screen.getByText("✓", { includeHiddenElements: true })).toBeTruthy();
    await fireEvent.press(control());
    expect(state().checked).toBe(false);
    expect(onChange).toHaveBeenNthCalledWith(1, true);
    expect(onChange).toHaveBeenNthCalledWith(2, false);
  });

  it("keeps the given value when controlled", async () => {
    const onChange = jest.fn();
    await render(<CheckboxSoft label="Agree" isSelected={false} onChange={onChange} testID="cb" />);
    await fireEvent.press(control());
    expect(onChange).toHaveBeenCalledWith(true);
    expect(state().checked).toBe(false);
  });

  it("ignores a press when read-only but is not disabled", async () => {
    const onChange = jest.fn();
    await render(<CheckboxSoft label="Agree" isReadOnly onChange={onChange} testID="cb" />);
    await fireEvent.press(control());
    expect(onChange).not.toHaveBeenCalled();
    expect(state().checked).toBe(false);
    expect(state().disabled).toBe(false);
  });

  it("is disabled, dimmed and ignores a press when disabled", async () => {
    const onChange = jest.fn();
    await render(<CheckboxSoft label="Agree" isDisabled onChange={onChange} testID="cb" />);
    expect(state().disabled).toBe(true);
    expect(StyleSheet.flatten(control().props.style).opacity).toBe(0.5);
    await fireEvent.press(control());
    expect(onChange).not.toHaveBeenCalled();
  });

  it("draws the unchecked box with a 1px charcoal outline on sand, hidden from screen readers", async () => {
    await render(<CheckboxSoft label="Agree" testID="cb" />);
    expect(box()).toMatchObject({ borderWidth: 1, borderColor: color.charcoal, backgroundColor: color.sand, width: 24, height: 24 });
    const hidden = screen.getByTestId("cb-box", { includeHiddenElements: true }).props;
    expect(hidden.accessibilityElementsHidden).toBe(true);
    expect(hidden.importantForAccessibility).toBe("no-hide-descendants");
  });

  it("fills the checked box with the tone (neutral by default)", async () => {
    await render(<CheckboxSoft label="Agree" tone="red" defaultSelected testID="cb" />);
    expect(box().backgroundColor?.toString().toUpperCase()).toBe(SOFT_HEX.red);
    await screen.unmount();
    await render(<CheckboxSoft label="Agree" defaultSelected testID="cb" />);
    expect(box().backgroundColor).toBe(color.charcoal);
  });

  it("names the control by its label with the required marker and keeps it when hidden", async () => {
    await render(<CheckboxSoft label="Terms" isRequired testID="cb" />);
    expect(screen.getByLabelText("Terms (required)")).toBe(control());
    expect(screen.getByText("Terms (required)")).toBeTruthy();
    await screen.unmount();
    await render(<CheckboxSoft label="Terms" hideLabel testID="cb" />);
    expect(screen.queryByText("Terms")).toBeNull();
    expect(screen.getByLabelText("Terms")).toBe(control());
  });

  it("puts the error and the description in the accessibility hint and announces the error", async () => {
    await render(<CheckboxSoft label="Terms" isInvalid errorMessage="Accept to continue" description="Read them" testID="cb" />);
    expect(control().props.accessibilityHint).toBe("Accept to continue. Read them");
    expect(screen.getByText("Accept to continue").props.accessibilityLiveRegion).toBe("polite");
    expect(screen.getByText("Read them")).toBeTruthy();
  });

  it("shows no error text while valid and runs validate on change", async () => {
    await render(<CheckboxSoft label="Terms" validate={(v) => (v ? true : "Accept first")} testID="cb" />);
    expect(screen.getByText("Accept first")).toBeTruthy();
    await fireEvent.press(control());
    expect(screen.queryByText("Accept first")).toBeNull();
  });

  it("passes style to the root", async () => {
    await render(<CheckboxSoft label="Agree" style={{ marginTop: 9 }} testID="cb" />);
    expect(StyleSheet.flatten(screen.getByTestId("cb-root").props.style).marginTop).toBe(9);
  });

  it("rings an invalid box in red and sets the option text like a radio option", async () => {
    await render(<CheckboxSoft label="Agree" isInvalid errorMessage="Bad" testID="cb" />);
    expect(box()).toMatchObject({ outlineWidth: 2, outlineColor: color.red });
    const label = StyleSheet.flatten(screen.getByText("Agree").props.style);
    expect(label).toMatchObject({ color: color.ink, fontSize: text.base.size });
    expect(label.textTransform).toBeUndefined();
  });
});
