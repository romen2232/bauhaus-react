import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextFieldSwiss } from "./TextFieldSwiss";

const input = () => screen.getByTestId("tf-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextFieldSwiss", () => {
  it("renders a labelled input that reports changes", async () => {
    const onChange = jest.fn();
    await render(<TextFieldSwiss label="Name" onChange={onChange} testID="tf" />);
    expect(screen.getByLabelText("Name")).toBe(input());
    await fireEvent.changeText(input(), "z");
    expect(onChange).toHaveBeenCalledWith("z");
  });

  it("styles the invalid state with this look's rules", async () => {
    await render(<TextFieldSwiss label="Name" isInvalid errorMessage="Bad" testID="tf" />);
    expect(flat().borderColor).toBe(color.red);
    expect(flat().borderBottomWidth).toBe(1);
    expect(screen.queryByTestId("field-error-marker")).toBeNull();
    expect(screen.getByText("Bad")).toBeTruthy();
  });
});
