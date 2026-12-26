import { mixHex } from "@bauhaus/core";
import { color, text } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextFieldSoft } from "./TextFieldSoft";

const input = () => screen.getByTestId("tf-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextFieldSoft", () => {
  it("keeps the given value when controlled with no onChange (Review Focus 1)", async () => {
    await render(<TextFieldSoft label="Name" value="a" testID="tf" />);
    await fireEvent.changeText(input(), "ab");
    expect(input().props.value).toBe("a");
  });

  it("holds its own value when uncontrolled and reports the change", async () => {
    const onChange = jest.fn();
    await render(<TextFieldSoft label="Name" defaultValue="a" onChange={onChange} testID="tf" />);
    expect(input().props.value).toBe("a");
    await fireEvent.changeText(input(), "ab");
    expect(input().props.value).toBe("ab");
    expect(onChange).toHaveBeenCalledWith("ab");
  });

  it("puts the error and the description in the input's accessibility hint and announces the error (Review Focus 3)", async () => {
    await render(<TextFieldSoft label="Name" isInvalid errorMessage="Bad" description="Help" testID="tf" />);
    expect(input().props.accessibilityHint).toBe("Bad. Help");
    expect(screen.getByText("Bad").props.accessibilityLiveRegion).toBe("polite");
    expect(screen.getByText("Help")).toBeTruthy();
  });

  it("shows no error text while valid", async () => {
    await render(<TextFieldSoft label="Name" errorMessage="Bad" description="Help" testID="tf" />);
    expect(screen.queryByText("Bad")).toBeNull();
    expect(input().props.accessibilityHint).toBe("Help");
  });

  it("names the input by its label, with the required marker", async () => {
    await render(<TextFieldSoft label="Email" isRequired testID="tf" />);
    expect(screen.getByLabelText("Email (required)")).toBe(input());
    expect(screen.getByText("Email (required)")).toBeTruthy();
  });

  it("keeps the label as the accessible name when it is hidden", async () => {
    await render(<TextFieldSoft label="Search" hideLabel testID="tf" />);
    expect(screen.queryByText("Search")).toBeNull();
    expect(screen.getByLabelText("Search")).toBe(input());
  });

  it("is not editable when disabled or read-only, and reports disabled", async () => {
    await render(<TextFieldSoft label="Name" isDisabled testID="tf" />);
    expect(input().props.editable).toBe(false);
    expect(input().props.accessibilityState).toMatchObject({ disabled: true });
    expect(flat().opacity).toBe(0.5);
    await screen.unmount();
    await render(<TextFieldSoft label="Name" isReadOnly testID="tf" />);
    expect(input().props.editable).toBe(false);
    expect(input().props.accessibilityState).toMatchObject({ disabled: false });
  });

  it("hides the characters of a password", async () => {
    await render(<TextFieldSoft label="Pass" type="password" testID="tf" />);
    expect(input().props.secureTextEntry).toBe(true);
  });

  it("sets the keyboard for an email and drops an unsupported autoComplete", async () => {
    await render(<TextFieldSoft label="Mail" type="email" autoComplete="section-x street" testID="tf" />);
    expect(input().props.keyboardType).toBe("email-address");
    expect(input().props.autoComplete).toBeUndefined();
  });

  it("colours the placeholder from the recipe", async () => {
    await render(<TextFieldSoft label="Name" placeholder="Jane" testID="tf" />);
    expect(input().props.placeholder).toBe("Jane");
    expect(input().props.placeholderTextColor).toBe(mixHex(color.charcoal, color.sand, 0.85));
  });

  it("runs validate on change and shows its message", async () => {
    await render(<TextFieldSoft label="Name" defaultValue="xyz" validate={(v) => (v.length > 2 ? true : "Too short")} testID="tf" />);
    expect(screen.queryByText("Too short")).toBeNull();
    await fireEvent.changeText(input(), "x");
    expect(screen.getByText("Too short")).toBeTruthy();
    expect(input().props.accessibilityHint).toBe("Too short");
  });

  it("hands a function errorMessage the validation result", async () => {
    await render(<TextFieldSoft label="Name" isInvalid errorMessage={(v) => `invalid=${String(v.isInvalid)}`} testID="tf" />);
    expect(screen.getByText("invalid=true")).toBeTruthy();
  });

  it("tracks focus into the styles and applies inputStyle last", async () => {
    await render(<TextFieldSoft label="Name" inputStyle={{ fontSize: 30 }} testID="tf" />);
    expect(flat().fontSize).toBe(30);
    expect(flat().height).toBe(44);
    expect(flat().borderRadius).toBe(9999);
    const outline = () => StyleSheet.flatten(screen.getByTestId("tf-control").props.style).outlineWidth;
    expect(outline()).toBeUndefined();
    await fireEvent(input(), "focus");
    expect(outline()).toBe(2);
    await fireEvent(input(), "blur");
    expect(outline()).toBeUndefined();
    expect(text.base.size).toBeGreaterThan(0);
  });

  it("passes style to the root and testID to the input", async () => {
    await render(<TextFieldSoft label="Name" style={{ marginTop: 9 }} testID="tf" />);
    expect(StyleSheet.flatten(screen.getByTestId("tf").props.style).marginTop).toBe(9);
  });
});
