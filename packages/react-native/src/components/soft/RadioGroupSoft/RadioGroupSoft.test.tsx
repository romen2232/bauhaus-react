import { color } from "@bauhaus/tokens";
import { SOFT_HEX } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Platform, StyleSheet } from "react-native";
import { RadioGroupSoft } from "./RadioGroupSoft";

const options = [
  { value: "a", label: "Free" },
  { value: "b", label: "Team", isDisabled: true },
  { value: "c", label: "Pro" },
];
const radio = (name: string) => screen.getByRole("radio", { name });
const circle = (v: string) => StyleSheet.flatten(screen.getByTestId(`rg-circle-${v}`, { includeHiddenElements: true }).props.style);

describe("RadioGroupSoft", () => {
  // The group is an accessibility element on Android only (see RadioGroupBase), so role queries run as Android.
  beforeEach(() => {
    jest.replaceProperty(Platform, "OS", "android");
  });
  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("is not an accessibility element on iOS, so VoiceOver can reach each radio", async () => {
    jest.replaceProperty(Platform, "OS", "ios");
    await render(<RadioGroupSoft label="Plan" options={options} testID="rg" />);
    expect(screen.getByTestId("rg-root").props.accessible).toBe(false);
    expect(screen.getAllByRole("radio")).toHaveLength(3);
  });

  it("is a named radio group of radios and only the selected one is checked", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" testID="rg" />);
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toBeTruthy();
    expect(screen.getAllByRole("radio")).toHaveLength(3);
    expect(radio("Free").props.accessibilityState).toMatchObject({ checked: true });
    expect(radio("Pro").props.accessibilityState).toMatchObject({ checked: false });
  });

  it("selects the pressed option, reports it and unchecks the others", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" onChange={onChange} testID="rg" />);
    await fireEvent.press(radio("Pro"));
    expect(onChange).toHaveBeenCalledWith("c");
    expect(radio("Pro").props.accessibilityState.checked).toBe(true);
    expect(radio("Free").props.accessibilityState.checked).toBe(false);
  });

  it("does nothing when a disabled option is pressed and exposes it as disabled (Review Focus 4)", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" onChange={onChange} testID="rg" />);
    expect(radio("Team").props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(radio("Team"));
    expect(onChange).not.toHaveBeenCalled();
    expect(radio("Free").props.accessibilityState.checked).toBe(true);
    expect(radio("Team").props.accessibilityState.checked).toBe(false);
    expect(StyleSheet.flatten(radio("Team").props.style).opacity).toBe(0.5);
    expect(StyleSheet.flatten(radio("Pro").props.style).opacity).toBeUndefined();
  });

  it("disables every option when the group is disabled", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSoft label="Plan" options={options} isDisabled onChange={onChange} testID="rg" />);
    for (const name of ["Free", "Team", "Pro"]) expect(radio(name).props.accessibilityState.disabled).toBe(true);
    await fireEvent.press(radio("Free"));
    expect(onChange).not.toHaveBeenCalled();
  });

  it("ignores presses when read-only but keeps the options enabled", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" isReadOnly onChange={onChange} testID="rg" />);
    await fireEvent.press(radio("Pro"));
    expect(onChange).not.toHaveBeenCalled();
    expect(radio("Free").props.accessibilityState.checked).toBe(true);
    expect(radio("Pro").props.accessibilityState.disabled).toBe(false);
  });

  it("keeps the given value when controlled and still reports the press", async () => {
    const onChange = jest.fn();
    await render(<RadioGroupSoft label="Plan" options={options} value="a" onChange={onChange} testID="rg" />);
    await fireEvent.press(radio("Pro"));
    expect(onChange).toHaveBeenCalledWith("c");
    expect(radio("Free").props.accessibilityState.checked).toBe(true);
  });

  it("draws the circle with a 1px charcoal outline on sand, hidden from screen readers", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} testID="rg" />);
    expect(circle("a")).toMatchObject({ borderWidth: 1, borderColor: color.charcoal, backgroundColor: color.sand, width: 24, height: 24, borderRadius: 9999 });
    const hidden = screen.getByTestId("rg-circle-a", { includeHiddenElements: true }).props;
    expect(hidden.accessibilityElementsHidden).toBe(true);
    expect(hidden.importantForAccessibility).toBe("no-hide-descendants");
  });

  it("fills the selected circle with the tone and paints the dot in the circle's text colour, only when selected", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" tone="red" testID="rg" />);
    expect(circle("a").backgroundColor?.toString().toUpperCase()).toBe(SOFT_HEX.red);
    const dot = StyleSheet.flatten(screen.getByTestId("rg-dot-a", { includeHiddenElements: true }).props.style);
    expect(dot).toMatchObject({ width: 10, height: 10, backgroundColor: color.ink });
    expect(screen.queryByTestId("rg-dot-c", { includeHiddenElements: true })).toBeNull();
  });

  it("is neutral (charcoal) by default", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} defaultValue="a" testID="rg" />);
    expect(circle("a").backgroundColor).toBe(color.charcoal);
  });

  it("lays options out in a column, or a wrapping row when horizontal", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} testID="rg" />);
    expect(StyleSheet.flatten(screen.getByTestId("rg-options").props.style)).toMatchObject({ flexDirection: "column" });
    await screen.unmount();
    await render(<RadioGroupSoft label="Plan" options={options} orientation="horizontal" testID="rg" />);
    expect(StyleSheet.flatten(screen.getByTestId("rg-options").props.style)).toMatchObject({ flexDirection: "row", flexWrap: "wrap", columnGap: 24 });
  });

  it("names the group by its label with the required marker, and keeps it when the label is hidden", async () => {
    await render(<RadioGroupSoft label="Plan" isRequired options={options} testID="rg" />);
    expect(screen.getByRole("radiogroup", { name: "Plan (required)" })).toBeTruthy();
    expect(screen.getByText("Plan (required)")).toBeTruthy();
    await screen.unmount();
    await render(<RadioGroupSoft label="Plan" hideLabel options={options} testID="rg" />);
    expect(screen.queryByText("Plan")).toBeNull();
    expect(screen.getByRole("radiogroup", { name: "Plan" })).toBeTruthy();
  });

  it("puts the error and the description in the group's accessibility hint and announces the error", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} isInvalid errorMessage="Pick a plan" description="Billed monthly" testID="rg" />);
    expect(screen.getByRole("radiogroup", { name: "Plan" }).props.accessibilityHint).toBe("Pick a plan. Billed monthly");
    expect(screen.getByText("Pick a plan").props.accessibilityLiveRegion).toBe("polite");
    expect(screen.getByText("Billed monthly")).toBeTruthy();
  });

  const hinted = { label: "Plan", options, isInvalid: true, errorMessage: "Bad", description: "Help", testID: "rg" } as const;

  it("on iOS the hint is on every radio, because the group is not accessible there", async () => {
    jest.replaceProperty(Platform, "OS", "ios");
    await render(<RadioGroupSoft {...hinted} />);
    for (const name of ["Free", "Team", "Pro"]) expect(radio(name).props.accessibilityHint).toBe("Bad. Help");
    expect(screen.getByTestId("rg-root").props.accessibilityHint).toBeUndefined();
  });

  it("on Android only the group carries the hint, not the radios", async () => {
    await render(<RadioGroupSoft {...hinted} />);
    for (const name of ["Free", "Team", "Pro"]) expect(radio(name).props.accessibilityHint).toBeUndefined();
    expect(screen.getByRole("radiogroup", { name: "Plan" }).props.accessibilityHint).toBe("Bad. Help");
  });

  it("shows no error while valid and runs validate on a chosen value", async () => {
    await render(<RadioGroupSoft label="Plan" options={options} validate={(v) => (v === "c" ? "Not Pro" : true)} testID="rg" />);
    expect(screen.queryByText("Not Pro")).toBeNull();
    await fireEvent.press(radio("Pro"));
    expect(screen.getByText("Not Pro")).toBeTruthy();
    await fireEvent.press(radio("Free"));
    expect(screen.queryByText("Not Pro")).toBeNull();
  });

  it("renders with no options and passes style to the root", async () => {
    await render(<RadioGroupSoft label="Plan" options={[]} style={{ marginTop: 9 }} testID="rg" />);
    expect(screen.queryAllByRole("radio")).toHaveLength(0);
    expect(StyleSheet.flatten(screen.getByTestId("rg-root").props.style).marginTop).toBe(9);
  });
});
