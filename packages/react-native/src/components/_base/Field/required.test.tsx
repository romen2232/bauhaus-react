import { fireEvent, render, screen } from "@testing-library/react-native";
import { CheckboxPlayful } from "../../playful/CheckboxPlayful/CheckboxPlayful";
import { RadioGroupPlayful } from "../../playful/RadioGroupPlayful/RadioGroupPlayful";
import { SelectPlayful } from "../../playful/SelectPlayful/SelectPlayful";
import { TextFieldPlayful } from "../../playful/TextFieldPlayful/TextFieldPlayful";
import { CheckboxSoft } from "../../soft/CheckboxSoft/CheckboxSoft";
import { SelectSoft } from "../../soft/SelectSoft/SelectSoft";
import { TextAreaSoft } from "../../soft/TextAreaSoft/TextAreaSoft";
import { RadioGroupSwiss } from "../../swiss/RadioGroupSwiss/RadioGroupSwiss";
import { SwitchSwiss } from "../../swiss/SwitchSwiss/SwitchSwiss";
import { TextFieldSwiss } from "../../swiss/TextFieldSwiss/TextFieldSwiss";

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  const { useRef } = require("react");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: () => false,
    useSharedValue: (v: number) => useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: (v: number) => v,
  };
});

const REQUIRED = "This field is required.";
const INVALID = "This value is not valid.";
const items = [{ id: "a", label: "Apple" }];
const options = [{ value: "a", label: "Email" }];

describe("required fields (native)", () => {
  it.each([
    ["TextFieldPlayful", TextFieldPlayful],
    ["TextFieldSwiss", TextFieldSwiss],
    ["TextAreaSoft", TextAreaSoft],
  ] as const)("%s shows the required text once an empty field loses focus", async (_, Field) => {
    await render(<Field label="Name" isRequired testID="f" />);
    expect(screen.queryByText(REQUIRED)).toBeNull();
    const input = screen.getByTestId("f-input");
    await fireEvent(input, "focus");
    await fireEvent.changeText(input, "  ");
    await fireEvent(input, "blur");
    expect(screen.getByText(REQUIRED)).toBeTruthy();
    expect(screen.getByTestId("f-input").props.accessibilityHint).toBe(REQUIRED);
    await fireEvent.changeText(screen.getByTestId("f-input"), "Ada");
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("does not mark a disabled required field", async () => {
    await render(<TextFieldPlayful label="Name" isRequired isDisabled testID="f" />);
    await fireEvent(screen.getByTestId("f-input"), "blur");
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("lets errorMessage and validate win over the required text", async () => {
    await render(<TextFieldPlayful label="Name" isRequired errorMessage="Tell us your name" testID="a" />);
    await fireEvent(screen.getByTestId("a-input"), "blur");
    expect(screen.getByText("Tell us your name")).toBeTruthy();
    await render(<TextFieldPlayful label="Name" isRequired validate={(v) => (v ? true : "Name needed")} testID="b" />);
    await fireEvent(screen.getByTestId("b-input"), "blur");
    expect(screen.getByText("Name needed")).toBeTruthy();
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("never shows an invalid field by colour alone", async () => {
    await render(<TextFieldPlayful label="Name" defaultValue="x" isInvalid />);
    expect(screen.getByText(INVALID)).toBeTruthy();
  });

  it.each([
    ["CheckboxSoft", CheckboxSoft],
    ["SwitchSwiss", SwitchSwiss],
  ] as const)("%s shows the required text once it is turned back off", async (_, Toggle) => {
    await render(<Toggle label="Agree" isRequired testID="t" />);
    await fireEvent.press(screen.getByTestId("t"));
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await fireEvent.press(screen.getByTestId("t"));
    expect(screen.getByText(REQUIRED)).toBeTruthy();
    expect(screen.getByTestId("t").props.accessibilityHint).toBe(REQUIRED);
  });

  it("shows the required text on a toggle the app marks invalid", async () => {
    await render(<CheckboxPlayful label="Agree" isRequired isInvalid />);
    expect(screen.getByText(REQUIRED)).toBeTruthy();
  });

  it.each([
    ["SelectPlayful", SelectPlayful],
    ["SelectSoft", SelectSoft],
  ] as const)("%s shows the required text when its list closes without a choice", async (_, Select) => {
    await render(<Select label="Fruit" items={items} isRequired testID="s" />);
    await fireEvent.press(screen.getByTestId("s"));
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await fireEvent.press(screen.getByTestId("s-backdrop"));
    expect(screen.getByText(REQUIRED)).toBeTruthy();
    expect(screen.getByTestId("s").props.accessibilityHint).toBe(REQUIRED);
  });

  it.each([
    ["RadioGroupPlayful", RadioGroupPlayful],
    ["RadioGroupSwiss", RadioGroupSwiss],
  ] as const)("%s shows the required text when the app marks it invalid with no choice", async (_, Group) => {
    await render(<Group label="Contact" options={options} isRequired isInvalid />);
    expect(screen.getByText(REQUIRED)).toBeTruthy();
  });

  it("does not mark a field the app clears after the user left it filled", async () => {
    const { rerender } = await render(<TextFieldPlayful label="Name" isRequired value="Ada" testID="f" />);
    await fireEvent(screen.getByTestId("f-input"), "blur");
    await rerender(<TextFieldPlayful label="Name" isRequired value="" testID="f" />);
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("shows the required text when the app commits a pressed turn-off later", async () => {
    const { rerender } = await render(<CheckboxSoft label="Agree" isRequired isSelected testID="t" />);
    await fireEvent.press(screen.getByTestId("t"));
    await rerender(<CheckboxSoft label="Agree" isRequired isSelected description="Saving" testID="t" />);
    await rerender(<CheckboxSoft label="Agree" isRequired isSelected={false} testID="t" />);
    expect(screen.getByText(REQUIRED)).toBeTruthy();
  });

  it("does not mark a toggle the app turns off", async () => {
    const { rerender } = await render(<CheckboxSoft label="Agree" isRequired isSelected testID="t" />);
    await rerender(<CheckboxSoft label="Agree" isRequired isSelected={false} testID="t" />);
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });

  it("keeps the error when the app disables the field and enables it again", async () => {
    const { rerender } = await render(<TextFieldPlayful label="Name" isRequired testID="f" />);
    await fireEvent(screen.getByTestId("f-input"), "blur");
    await rerender(<TextFieldPlayful label="Name" isRequired isDisabled testID="f" />);
    expect(screen.queryByText(REQUIRED)).toBeNull();
    await rerender(<TextFieldPlayful label="Name" isRequired testID="f" />);
    expect(screen.getByText(REQUIRED)).toBeTruthy();
  });

  it("never marks a read-only required field", async () => {
    await render(<TextFieldPlayful label="Name" isRequired isReadOnly testID="f" />);
    await fireEvent(screen.getByTestId("f-input"), "blur");
    expect(screen.queryByText(REQUIRED)).toBeNull();
  });
});
