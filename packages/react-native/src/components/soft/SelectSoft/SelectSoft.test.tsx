import { mixHex } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet, View } from "react-native";
import { SelectSoft } from "./SelectSoft";

const items = [
  { id: "a", label: "Apple" },
  { id: "b", label: "Banana" },
  { id: "c", label: "Cherry", isDisabled: true },
];
const trigger = () => screen.getByRole("combobox", { name: "Fruit" });
const style = (el: { props: { style?: unknown } }) => StyleSheet.flatten(el.props.style as never) as Record<string, unknown>;
const option = (name: string) => screen.getByRole("menuitem", { name });

describe("SelectSoft", () => {
  it("is a combobox named by its label that shows the placeholder, collapsed", async () => {
    await render(<SelectSoft label="Fruit" items={items} />);
    expect(trigger().props.accessibilityState).toMatchObject({ expanded: false, disabled: false });
    expect(trigger().props.accessibilityValue).toEqual({ text: "Select an option" });
    expect(screen.getByText("Select an option")).toBeTruthy();
    expect(screen.queryByText("Banana")).toBeNull();
  });

  it("uses a custom placeholder", async () => {
    await render(<SelectSoft label="Fruit" items={items} placeholder="Pick one" />);
    expect(trigger().props.accessibilityValue).toEqual({ text: "Pick one" });
  });

  it("adds (required) to the accessible name", async () => {
    await render(<SelectSoft label="Fruit" items={items} isRequired />);
    expect(screen.getByRole("combobox", { name: "Fruit (required)" })).toBeTruthy();
  });

  it("hides the chevron from screen readers", async () => {
    await render(<SelectSoft label="Fruit" items={items} testID="sel" />);
    expect(screen.getByText("▾", { includeHiddenElements: true }).props.accessibilityElementsHidden).toBe(true);
  });

  it("opens a list of menu items on press and reports expanded", async () => {
    await render(<SelectSoft label="Fruit" items={items} />);
    await fireEvent.press(trigger());
    expect(trigger().props.accessibilityState.expanded).toBe(true);
    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
  });

  it("selects an item: reports its key, closes the list, shows its label and goes expanded true to false", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSoft label="Fruit" items={items} onSelectionChange={onSelectionChange} />);
    await fireEvent.press(trigger());
    expect(trigger().props.accessibilityState.expanded).toBe(true);
    await fireEvent.press(option("Banana"));
    expect(onSelectionChange).toHaveBeenCalledWith("b");
    expect(screen.queryByRole("menuitem")).toBeNull();
    expect(trigger().props.accessibilityState.expanded).toBe(false);
    expect(trigger().props.accessibilityValue).toEqual({ text: "Banana" });
    expect(screen.getByText("Banana")).toBeTruthy();
  });

  it("marks the selected item and shows its check", async () => {
    await render(<SelectSoft label="Fruit" items={items} defaultSelectedKey="b" testID="sel" />);
    await fireEvent.press(trigger());
    expect(option("Banana").props.accessibilityState.selected).toBe(true);
    expect(option("Apple").props.accessibilityState.selected).toBe(false);
    expect(screen.getAllByText("✓", { includeHiddenElements: true })).toHaveLength(1);
  });

  it("does nothing and stays open when a disabled item is pressed, exposing it as disabled (Review Focus 4)", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSoft label="Fruit" items={items} onSelectionChange={onSelectionChange} />);
    await fireEvent.press(trigger());
    expect(option("Cherry").props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(option("Cherry"));
    expect(onSelectionChange).not.toHaveBeenCalled();
    expect(screen.getAllByRole("menuitem")).toHaveLength(3);
    expect(trigger().props.accessibilityState.expanded).toBe(true);
    expect(style(option("Cherry")).opacity).toBe(0.5);
  });

  it("opens an empty list and shows No options (Review Focus 2)", async () => {
    await render(<SelectSoft label="Fruit" items={[]} />);
    await fireEvent.press(trigger());
    expect(screen.getByText("No options")).toBeTruthy();
    expect(screen.queryByRole("menuitem")).toBeNull();
  });

  it("shows the placeholder for a selectedKey that matches no item (Review Focus 2)", async () => {
    await render(<SelectSoft label="Fruit" items={items} selectedKey="zz" />);
    expect(trigger().props.accessibilityValue).toEqual({ text: "Select an option" });
  });

  it("is controlled by selectedKey: it reports the pick and keeps showing the given key", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSoft label="Fruit" items={items} selectedKey="a" onSelectionChange={onSelectionChange} />);
    await fireEvent.press(trigger());
    await fireEvent.press(option("Banana"));
    expect(onSelectionChange).toHaveBeenCalledWith("b");
    expect(trigger().props.accessibilityValue).toEqual({ text: "Apple" });
  });

  it("closes without a selection when the system asks (Android back)", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSoft label="Fruit" items={items} onSelectionChange={onSelectionChange} testID="sel" />);
    await fireEvent.press(trigger());
    await fireEvent(screen.getByTestId("sel-modal"), "requestClose");
    expect(screen.queryByRole("menuitem")).toBeNull();
    expect(onSelectionChange).not.toHaveBeenCalled();
    expect(trigger().props.accessibilityState.expanded).toBe(false);
  });

  it("closes without a selection when the backdrop is pressed", async () => {
    const onSelectionChange = jest.fn();
    await render(<SelectSoft label="Fruit" items={items} onSelectionChange={onSelectionChange} testID="sel" />);
    await fireEvent.press(trigger());
    await fireEvent.press(screen.getByTestId("sel-backdrop"));
    expect(screen.queryByRole("menuitem")).toBeNull();
    expect(onSelectionChange).not.toHaveBeenCalled();
  });

  it("does not open when disabled and exposes it as disabled", async () => {
    await render(<SelectSoft label="Fruit" items={items} isDisabled />);
    expect(trigger().props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(trigger());
    expect(screen.queryByRole("menuitem")).toBeNull();
    expect(style(trigger()).opacity).toBe(0.5);
  });

  it("puts the description and error in the trigger's accessibilityHint and announces the error politely", async () => {
    await render(<SelectSoft label="Fruit" items={items} isInvalid errorMessage="Pick one" description="Help" />);
    expect(trigger().props.accessibilityHint).toBe("Pick one. Help");
    expect(screen.getByText("Pick one").props.accessibilityLiveRegion).toBe("polite");
  });

  it("validates a chosen key and shows its message", async () => {
    await render(<SelectSoft label="Fruit" items={items} validate={(k) => (k === "b" ? "No bananas" : null)} />);
    await fireEvent.press(trigger());
    await fireEvent.press(option("Banana"));
    expect(screen.getByText("No bananas")).toBeTruthy();
  });

  it("draws the Soft sand pill trigger with a 1px charcoal outline and a borderless sand popover", async () => {
    await render(<SelectSoft label="Fruit" items={items} testID="sel" />);
    expect(style(trigger())).toMatchObject({ borderWidth: 1, borderColor: color.charcoal, backgroundColor: color.sand, borderRadius: 9999 });
    await fireEvent.press(trigger());
    const pop = style(screen.getByTestId("sel-popover"));
    expect(pop.backgroundColor).toBe(color.sand);
    expect(pop.borderWidth).toBeUndefined();
  });

  it("colours the placeholder with the charcoal-over-sand mix, and the chosen value ink", async () => {
    await render(<SelectSoft label="Fruit" items={items} testID="sel" />);
    expect(style(screen.getByTestId("sel-value")).color).toBe(mixHex(color.charcoal, color.sand, 0.85));
    await fireEvent.press(trigger());
    await fireEvent.press(option("Apple"));
    expect(style(screen.getByTestId("sel-value")).color).toBe(color.ink);
  });

  it("scrolls the list after five rows", async () => {
    const many = Array.from({ length: 9 }, (_, i) => ({ id: String(i), label: `Item ${i}` }));
    await render(<SelectSoft label="Fruit" items={many} testID="sel" />);
    await fireEvent.press(trigger());
    const max = style(screen.getByTestId("sel-list")).maxHeight as number;
    const first = style(screen.getByTestId("sel-option-0"));
    expect(max).toBeGreaterThan(0);
    expect(max / 5).toBeCloseTo((first.paddingVertical as number) * 2 + 20, 0);
  });

  describe("anchoring", () => {
    const measureInWindow = (View as unknown as { prototype: { measureInWindow: jest.Mock } }).prototype.measureInWindow;
    afterEach(() => measureInWindow.mockReset());

    it("anchors the list under the trigger and at least as wide as it once measured", async () => {
      measureInWindow.mockImplementation((cb: (x: number, y: number, w: number, h: number) => void) => cb(10, 100, 200, 44));
      await render(<SelectSoft label="Fruit" items={items} testID="sel" />);
      await fireEvent.press(trigger());
      expect(style(screen.getByTestId("sel-popover"))).toMatchObject({ position: "absolute", left: 10, top: 152, minWidth: 200 });
    });

    it("flips above the trigger when there is not enough room below", async () => {
      // The test window is 1334 tall: a trigger near the bottom leaves less room than the three rows need.
      measureInWindow.mockImplementation((cb: (x: number, y: number, w: number, h: number) => void) => cb(10, 1300, 200, 44));
      await render(<SelectSoft label="Fruit" items={items} testID="sel" />);
      await fireEvent.press(trigger());
      const pop = style(screen.getByTestId("sel-popover"));
      expect(pop.top).toBeUndefined();
      expect(pop.bottom).toBe(1334 - 1300 + 8);
    });
  });
});
