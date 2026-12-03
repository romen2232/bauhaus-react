import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TabsPlayful } from "./TabsPlayful";

const items = [
  { id: "a", title: "One", content: "First panel" },
  { id: "b", title: "Two", content: "Second panel", disabled: true },
  { id: "c", title: "Three", content: "Third panel" },
];
const tab = (name: string) => screen.getByRole("tab", { name });
const flat = (name: string) => StyleSheet.flatten(tab(name).props.style);

describe("TabsPlayful", () => {
  it("names the tab list and selects the first enabled tab", async () => {
    await render(<TabsPlayful label="Sections" items={items} />);
    // A tablist is a container: it is not an accessibility element itself, so it is found by label, not by role.
    expect(screen.getByLabelText("Sections").props.accessibilityRole).toBe("tablist");
    expect(tab("One").props.accessibilityState).toMatchObject({ selected: true, disabled: false });
    expect(screen.getByText("First panel")).toBeTruthy();
    expect(screen.queryByText("Third panel")).toBeNull();
  });

  it("selects a pressed tab, reports it and shows only its panel", async () => {
    const onSelectionChange = jest.fn();
    await render(<TabsPlayful label="Sections" items={items} onSelectionChange={onSelectionChange} />);
    await fireEvent.press(tab("Three"));
    expect(onSelectionChange).toHaveBeenCalledWith("c");
    expect(screen.getByText("Third panel")).toBeTruthy();
    expect(screen.queryByText("First panel")).toBeNull();
  });

  it("ignores a press on a disabled tab and exposes it as disabled", async () => {
    const onSelectionChange = jest.fn();
    await render(<TabsPlayful label="Sections" items={items} onSelectionChange={onSelectionChange} />);
    expect(tab("Two").props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(tab("Two"));
    // react-stately reports the initial first-enabled selection on mount (as on web); a press on "Two" adds nothing.
    expect(onSelectionChange).not.toHaveBeenCalledWith("b");
    expect(screen.getByText("First panel")).toBeTruthy();
  });

  it("a controlled selectedKey ignores presses until the parent changes it", async () => {
    const onSelectionChange = jest.fn();
    const ui = (selectedKey: string) => <TabsPlayful label="Sections" items={items} selectedKey={selectedKey} onSelectionChange={onSelectionChange} />;
    await render(ui("a"));
    await fireEvent.press(tab("Three"));
    expect(onSelectionChange).toHaveBeenCalledWith("c");
    expect(screen.getByText("First panel")).toBeTruthy();
    await screen.rerender(ui("c"));
    expect(screen.getByText("Third panel")).toBeTruthy();
  });

  it("an unknown selectedKey falls back to the first enabled tab (Review Focus 4)", async () => {
    await render(<TabsPlayful label="Sections" items={items} selectedKey="zz" />);
    expect(tab("One").props.accessibilityState.selected).toBe(true);
    expect(screen.getByText("First panel")).toBeTruthy();
  });

  it("fills the selected tab with ink and paper text", async () => {
    await render(<TabsPlayful label="Sections" items={items} />);
    expect(flat("One").backgroundColor).toBe(color.ink);
    expect(flat("Three").backgroundColor).toBeUndefined();
  });

  it("labels the panel with a string title", async () => {
    await render(<TabsPlayful label="Sections" items={items} testID="t" />);
    expect(screen.getByTestId("t-panel").props.accessibilityLabel).toBe("One");
  });
});
