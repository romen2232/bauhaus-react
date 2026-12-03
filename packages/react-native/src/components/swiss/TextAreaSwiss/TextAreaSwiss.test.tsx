import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextAreaSwiss } from "./TextAreaSwiss";

const input = () => screen.getByTestId("ta-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextAreaSwiss", () => {
  it("renders a labelled input that reports changes", async () => {
    const onChange = jest.fn();
    await render(<TextAreaSwiss label="Name" onChange={onChange} testID="ta" />);
    expect(screen.getByLabelText("Name")).toBe(input());
    await fireEvent.changeText(input(), "z");
    expect(onChange).toHaveBeenCalledWith("z");
  });

  it("styles the invalid state with this look's rules", async () => {
    await render(<TextAreaSwiss label="Name" isInvalid errorMessage="Bad" testID="ta" />);
    expect(flat().borderColor).toBe(color.red);
    expect(flat().borderBottomWidth).toBe(1);
    expect(screen.queryByTestId("field-error-marker")).toBeNull();
    expect(screen.getByText("Bad")).toBeTruthy();
  });
});
