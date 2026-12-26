import { fireEvent, render, screen } from "@testing-library/react-native";
import { TextAreaPlayful } from "../../playful/TextAreaPlayful";
import { TextFieldPlayful } from "../../playful/TextFieldPlayful";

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
});
