import { accent, color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { SelectSwiss } from "./SelectSwiss";

const items = [
  { id: "a", label: "Apple" },
  { id: "b", label: "Banana" },
];
const trigger = () => screen.getByRole("combobox", { name: "Fruit" });
const style = (el: { props: { style?: unknown } }) => StyleSheet.flatten(el.props.style as never) as Record<string, unknown>;

describe("SelectSwiss", () => {
  it("draws a bottom rule only, which turns to the accent when invalid", async () => {
    const { rerender } = await render(<SelectSwiss label="Fruit" items={items} />);
    expect(style(trigger())).toMatchObject({ borderBottomWidth: 1, borderColor: color.ink, backgroundColor: "transparent" });
    expect(style(trigger()).borderTopWidth).toBeUndefined();
    await rerender(<SelectSwiss label="Fruit" items={items} isInvalid errorMessage="Pick one" />);
    expect(style(trigger()).borderColor).toBe(color[accent.ref]);
  });

  it("opens a square popover on a hairline rule and selects on press", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSwiss label="Fruit" items={items} onSelectionChange={onSelectionChange} testID="sel" />);
    await fireEvent.press(trigger());
    expect(style(screen.getByTestId("sel-popover"))).toMatchObject({ borderWidth: 1, borderColor: color.rule, borderRadius: 0 });
    await fireEvent.press(screen.getByRole("menuitem", { name: "Apple" }));
    expect(onSelectionChange).toHaveBeenCalledWith("a");
  });

  it("shows the selected option in ink and the others muted", async () => {
    await render(<SelectSwiss label="Fruit" items={items} defaultSelectedKey="b" testID="sel" />);
    await fireEvent.press(trigger());
    const label = (id: string) => style(screen.getByTestId(`sel-option-${id}-label`));
    expect(label("b").color).toBe(color.ink);
    expect(label("a").color).toBe(color.mutedText);
  });
});
