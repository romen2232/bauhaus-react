import { CHECKBOX_DEFAULTS } from "@bauhaus/core";
import { color, text } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { CheckboxPlayful } from "./CheckboxPlayful";

const box = () => StyleSheet.flatten(screen.getByTestId("cb-box", { includeHiddenElements: true }).props.style);

describe("CheckboxPlayful", () => {
  it("uses the shared defaults and draws a square 2px ink box", async () => {
    expect(CHECKBOX_DEFAULTS.playful.color).toBe("ink");
    await render(<CheckboxPlayful label="Agree" defaultSelected testID="cb" />);
    expect(box()).toMatchObject({ borderWidth: 2, borderColor: color.ink, borderRadius: 0, backgroundColor: color.ink });
  });

  it("draws the glyph in the colour that passes on the checked fill", async () => {
    await render(<CheckboxPlayful label="Agree" color="yellow" defaultSelected testID="cb" />);
    expect(box().backgroundColor).toBe(color.yellow);
    expect(StyleSheet.flatten(screen.getByText("✓", { includeHiddenElements: true }).props.style).color).toBe(color.ink);
    await screen.unmount();
    await render(<CheckboxPlayful label="Agree" color="blue" defaultSelected testID="cb" />);
    expect(StyleSheet.flatten(screen.getByText("✓", { includeHiddenElements: true }).props.style).color).toBe(color.paper);
  });

  it("marks an invalid field with a red marker next to the error", async () => {
    await render(<CheckboxPlayful label="Agree" isInvalid errorMessage="Bad" testID="cb" />);
    expect(StyleSheet.flatten(screen.getByTestId("field-error-marker", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.red);
  });

  it("turns an invalid box border red and sets the option text like a radio option", async () => {
    await render(<CheckboxPlayful label="Agree" isInvalid errorMessage="Bad" testID="cb" />);
    expect(box()).toMatchObject({ borderWidth: 2, borderColor: color.red });
    const label = StyleSheet.flatten(screen.getByText("Agree").props.style);
    expect(label).toMatchObject({ color: color.ink, fontSize: text.base.size });
    expect(label.textTransform).toBeUndefined();
  });
});
