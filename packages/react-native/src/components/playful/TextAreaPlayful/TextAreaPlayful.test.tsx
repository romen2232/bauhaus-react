import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextAreaPlayful } from "./TextAreaPlayful";

const input = () => screen.getByTestId("ta-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextAreaPlayful", () => {
  it("renders a labelled input that reports changes", async () => {
    const onChange = jest.fn();
    await render(<TextAreaPlayful label="Name" onChange={onChange} testID="ta" />);
    expect(screen.getByLabelText("Name")).toBe(input());
    await fireEvent.changeText(input(), "z");
    expect(onChange).toHaveBeenCalledWith("z");
  });

  it("styles the invalid state with this look's rules", async () => {
    await render(<TextAreaPlayful label="Name" isInvalid errorMessage="Bad" testID="ta" />);
    expect(flat().borderColor).toBe(color.ink);
    expect(screen.getByTestId("ta-bar", { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByText("Bad")).toBeTruthy();
  });
});
