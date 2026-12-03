import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TextAreaSoft } from "./TextAreaSoft";

const input = () => screen.getByTestId("ta-input");
const flat = () => StyleSheet.flatten(input().props.style);

describe("TextAreaSoft", () => {
  it("is a multiline input with 3 rows by default and the soft radius", async () => {
    await render(<TextAreaSoft label="Notes" testID="ta" />);
    expect(input().props.multiline).toBe(true);
    expect(input().props.numberOfLines).toBe(3);
    expect(flat().borderRadius).toBeLessThan(9999);
    expect(flat().textAlignVertical).toBe("top");
  });

  it("grows its minimum height with rows", async () => {
    await render(<TextAreaSoft label="Notes" rows={3} testID="ta" />);
    const three = flat().minHeight as number;
    await screen.unmount();
    await render(<TextAreaSoft label="Notes" rows={5} testID="ta" />);
    expect(input().props.numberOfLines).toBe(5);
    expect(flat().minHeight as number).toBeGreaterThan(three);
  });

  it("keeps a controlled value without onChange and reports uncontrolled changes", async () => {
    await render(<TextAreaSoft label="Notes" value="a" testID="ta" />);
    await fireEvent.changeText(input(), "ab");
    expect(input().props.value).toBe("a");
    await screen.unmount();
    const onChange = jest.fn();
    await render(<TextAreaSoft label="Notes" defaultValue="a" onChange={onChange} testID="ta" />);
    await fireEvent.changeText(input(), "ab");
    expect(input().props.value).toBe("ab");
    expect(onChange).toHaveBeenCalledWith("ab");
  });

  it("puts the error and description in the hint", async () => {
    await render(<TextAreaSoft label="Notes" isInvalid errorMessage="Bad" description="Help" testID="ta" />);
    expect(input().props.accessibilityHint).toBe("Bad. Help");
    expect(screen.getByText("Bad").props.accessibilityLiveRegion).toBe("polite");
    expect(screen.getByLabelText("Notes")).toBe(input());
  });
});
