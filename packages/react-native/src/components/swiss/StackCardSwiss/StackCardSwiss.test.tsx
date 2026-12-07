import { accent, color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text } from "react-native";
import { StackCardSwiss } from "./StackCardSwiss";

const flat = (id: string, opts = {}) => StyleSheet.flatten(screen.getByTestId(id, opts).props.style);

describe("StackCardSwiss", () => {
  it("renders its body as Text and hides the spine from accessibility", async () => {
    await render(<StackCardSwiss testID="s">Room</StackCardSwiss>);
    expect(screen.getByText("Room").type).toBe("Text");
    expect(screen.getByTestId("s-spine", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
    expect(screen.queryByText("Room", { includeHiddenElements: false })).toBeTruthy();
  });

  it("pins the spine to the left edge", async () => {
    await render(<StackCardSwiss testID="s">Room</StackCardSwiss>);
    expect(flat("s-spine", { includeHiddenElements: true })).toMatchObject({ position: "absolute", top: 0, bottom: 0, left: 0 });
  });

  it("renders an action element, and wraps a string action in Text", async () => {
    await render(<StackCardSwiss action={<Text>+</Text>} testID="s">Room</StackCardSwiss>);
    expect(screen.getByText("+")).toBeTruthy();
    expect(screen.getByTestId("s-action")).toBeTruthy();
  });

  it("omits the action cell without an action", async () => {
    await render(<StackCardSwiss testID="s">Room</StackCardSwiss>);
    expect(screen.queryByTestId("s-action")).toBeNull();
    expect(screen.getByTestId("s").props.accessibilityRole).toBeUndefined();
  });

  it("draws a 2px ink spine by default and the accent spine only when asked", async () => {
    await render(<StackCardSwiss testID="s">Room</StackCardSwiss>);
    expect(flat("s-spine", { includeHiddenElements: true })).toMatchObject({ width: 2, backgroundColor: color.ink });
    await screen.unmount();
    await render(<StackCardSwiss accent testID="s">Room</StackCardSwiss>);
    expect(flat("s-spine", { includeHiddenElements: true })).toMatchObject({ width: 2, backgroundColor: color[accent.ref] });
  });
});
