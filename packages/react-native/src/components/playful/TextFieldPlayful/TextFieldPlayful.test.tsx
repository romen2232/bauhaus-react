import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextFieldPlayful } from "./TextFieldPlayful";

const input = () => screen.getByTestId("tf-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextFieldPlayful", () => {
  it("renders a labelled input that reports changes", async () => {
    const onChange = jest.fn();
    await render(<TextFieldPlayful label="Name" onChange={onChange} testID="tf" />);
    expect(screen.getByLabelText("Name")).toBe(input());
    await fireEvent.changeText(input(), "z");
    expect(onChange).toHaveBeenCalledWith("z");
  });

  it("styles the invalid state with this look's rules", async () => {
    await render(<TextFieldPlayful label="Name" isInvalid errorMessage="Bad" testID="tf" />);
    expect(flat().borderColor).toBe(color.ink);
    expect(screen.getByTestId("tf-bar", { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByText("Bad")).toBeTruthy();
  });
});
