import { SOFT_HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text } from "react-native";
import { StackCardSoft } from "./StackCardSoft";

const flat = (id: string, opts = {}) => StyleSheet.flatten(screen.getByTestId(id, opts).props.style);

describe("StackCardSoft", () => {
  it("renders its body as Text and hides the spine from accessibility", async () => {
    await render(<StackCardSoft testID="s">Room</StackCardSoft>);
    expect(screen.getByText("Room").type).toBe("Text");
    expect(screen.getByTestId("s-spine", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
    expect(screen.queryByText("Room", { includeHiddenElements: false })).toBeTruthy();
  });

  it("keeps the spine in flow as an 8px stretched edge that never shrinks", async () => {
    await render(<StackCardSoft testID="s">Room</StackCardSoft>);
    expect(flat("s-spine", { includeHiddenElements: true })).toMatchObject({ width: 8, flexShrink: 0 });
    expect(flat("s")).toMatchObject({ flexDirection: "row", alignItems: "stretch", overflow: "hidden" });
  });

  it("renders an action element, and wraps a string action in Text", async () => {
    await render(<StackCardSoft action={<Text>+</Text>} testID="s">Room</StackCardSoft>);
    expect(screen.getByText("+")).toBeTruthy();
    expect(screen.getByTestId("s-action")).toBeTruthy();
  });

  it("omits the action cell without an action", async () => {
    await render(<StackCardSoft testID="s">Room</StackCardSoft>);
    expect(screen.queryByTestId("s-action")).toBeNull();
    expect(screen.getByTestId("s").props.accessibilityRole).toBeUndefined();
  });

  it("defaults the spine to the red tone and accepts a tone", async () => {
    await render(<StackCardSoft testID="s">Room</StackCardSoft>);
    expect(flat("s-spine", { includeHiddenElements: true }).backgroundColor.toLowerCase()).toBe(SOFT_HEX.red.toLowerCase());
    await render(<StackCardSoft testID="t" tone="neutral">Room</StackCardSoft>);
    expect(flat("t-spine", { includeHiddenElements: true }).backgroundColor.toLowerCase()).toBe(SOFT_HEX.neutral.toLowerCase());
  });
});
