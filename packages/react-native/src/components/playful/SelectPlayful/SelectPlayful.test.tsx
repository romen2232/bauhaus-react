import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { SelectPlayful } from "./SelectPlayful";

const items = [
  { id: "a", label: "Apple" },
  { id: "b", label: "Banana" },
];
const trigger = () => screen.getByRole("combobox", { name: "Fruit" });
const style = (el: { props: { style?: unknown } }) => StyleSheet.flatten(el.props.style as never) as Record<string, unknown>;

describe("SelectPlayful", () => {
  it("draws an ink-bordered white square trigger with the invalid bar only while invalid", async () => {
    const { rerender } = await render(<SelectPlayful label="Fruit" items={items} testID="sel" />);
    expect(style(trigger())).toMatchObject({ borderWidth: 2, borderColor: color.ink, backgroundColor: color.paperWhite, borderRadius: 0 });
    expect(screen.queryByTestId("sel-bar", { includeHiddenElements: true })).toBeNull();
    await rerender(<SelectPlayful label="Fruit" items={items} testID="sel" isInvalid errorMessage="Pick one" />);
    expect(screen.getByTestId("sel-bar", { includeHiddenElements: true })).toBeTruthy();
    expect(screen.getByText("Pick one")).toBeTruthy();
  });

  it("opens a bordered popover with a hard shadow and a muted placeholder", async () => {
    await render(<SelectPlayful label="Fruit" items={items} testID="sel" />);
    expect(style(screen.getByTestId("sel-value")).color).toBe(color.mutedText);
    await fireEvent.press(trigger());
    expect(style(screen.getByTestId("sel-popover"))).toMatchObject({ borderWidth: 2, borderColor: color.ink, backgroundColor: color.paperWhite });
    expect(screen.getByTestId("sel-popover-shadow", { includeHiddenElements: true })).toBeTruthy();
  });

  it("picks an item with the pointer and reports the key", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectPlayful label="Fruit" items={items} onSelectionChange={onSelectionChange} />);
    await fireEvent.press(trigger());
    await fireEvent.press(screen.getByRole("menuitem", { name: "Banana" }));
    expect(onSelectionChange).toHaveBeenCalledWith("b");
  });
});
