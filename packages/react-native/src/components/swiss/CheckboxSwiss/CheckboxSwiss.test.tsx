import { accent, color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { CheckboxSwiss } from "./CheckboxSwiss";

const box = () => StyleSheet.flatten(screen.getByTestId("cb-box", { includeHiddenElements: true }).props.style);

describe("CheckboxSwiss", () => {
  it("draws a square hairline box that turns solid ink with a white mark when checked", async () => {
    await render(<CheckboxSwiss label="Agree" testID="cb" />);
    expect(box()).toMatchObject({ borderWidth: 1, borderColor: color.ink, borderRadius: 0, backgroundColor: "transparent" });
    await screen.unmount();
    await render(<CheckboxSwiss label="Agree" defaultSelected testID="cb" />);
    expect(box().backgroundColor).toBe(color.ink);
    expect(StyleSheet.flatten(screen.getByText("✓", { includeHiddenElements: true }).props.style).color).toBe(color.paperWhite);
  });

  it("marks an invalid field with an accent box border and no error marker, never red text", async () => {
    await render(<CheckboxSwiss label="Agree" isInvalid errorMessage="Bad" testID="cb" />);
    expect(screen.queryByTestId("field-error-marker", { includeHiddenElements: true })).toBeNull();
    expect(box()).toMatchObject({ borderWidth: 1, borderColor: color[accent.ref] });
    expect(StyleSheet.flatten(screen.getByText("Bad").props.style).color).toBe(color.ink);
  });
});
