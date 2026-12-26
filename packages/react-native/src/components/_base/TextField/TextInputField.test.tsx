import { fireEvent, render, screen } from "@testing-library/react-native";
import { TextAreaPlayful } from "../../playful/TextAreaPlayful";
import { TextFieldPlayful } from "../../playful/TextFieldPlayful";
import { TextAreaSoft } from "../../soft/TextAreaSoft";
import { TextFieldSoft } from "../../soft/TextFieldSoft";
import { StyleSheet } from "react-native";

const input = () => screen.getByTestId("tf-input");

describe("text input events and keyboard", () => {
  it("submits the text and keeps the field focused", async () => {
    const onSubmit = jest.fn();
    await render(<TextFieldPlayful label="Task" defaultValue="milk" onSubmit={onSubmit} testID="tf" />);
    await fireEvent(input(), "submitEditing");
    expect(onSubmit).toHaveBeenCalledWith("milk");
    expect(input().props.submitBehavior).toBe("submit");
    expect(input().props.returnKeyType).toBe("done");
  });

  it("reports losing focus and still turns a required empty field invalid", async () => {
    const onBlur = jest.fn();
    await render(<TextFieldPlayful label="Task" isRequired errorMessage="Needed" onBlur={onBlur} testID="tf" />);
    await fireEvent(input(), "blur");
    expect(onBlur).toHaveBeenCalledTimes(1);
    expect(screen.getByText("Needed")).toBeTruthy();
  });

  it("reports losing focus on a text area", async () => {
    const onBlur = jest.fn();
    await render(<TextAreaPlayful label="Notes" onBlur={onBlur} testID="tf" />);
    await fireEvent(input(), "blur");
    expect(onBlur).toHaveBeenCalledTimes(1);
  });

  it("asks for the keyboard the caller names", async () => {
    await render(<TextFieldPlayful label="Minutes" inputMode="numeric" autoCapitalize="none" testID="tf" />);
    expect(input().props.inputMode).toBe("numeric");
    expect(input().props.autoCapitalize).toBe("none");
  });

  // Android pads a TextInput by default. In a fixed-height box the text then overflows, the input
  // scrolls inside itself, and a swipe that starts on it never reaches the page.
  it("leaves a single line no vertical padding to overflow with", async () => {
    await render(<TextFieldPlayful label="Task" testID="tf" />);
    expect(StyleSheet.flatten(input().props.style).paddingVertical).toBe(0);
  });

  // Android drops a TextInput's padding when an outline is added to it, so the box around it draws it.
  it("draws the focus outline around the input, not on it", async () => {
    await render(<TextFieldPlayful label="Task" testID="tf" />);
    const outline = (id: string) => StyleSheet.flatten(screen.getByTestId(id).props.style).outlineWidth;
    await fireEvent(input(), "focus");
    expect(outline("tf-input")).toBeUndefined();
    expect(outline("tf-control")).toBe(2);
    await fireEvent(input(), "blur");
    expect(outline("tf-control")).toBeUndefined();
  });

  // The box draws the outline, so it needs the input's corners or a pill gets a square outline.
  it.each([
    ["text field", TextFieldSoft],
    ["text area", TextAreaSoft],
  ])("rounds the focus outline of a soft %s like its input", async (_name, Field) => {
    await render(<Field label="Task" testID="tf" />);
    await fireEvent(input(), "focus");
    const style = (id: string) => StyleSheet.flatten(screen.getByTestId(id).props.style);
    expect(style("tf-input").borderRadius).toBeGreaterThan(0);
    expect(style("tf-control").borderRadius).toBe(style("tf-input").borderRadius);
  });
});
