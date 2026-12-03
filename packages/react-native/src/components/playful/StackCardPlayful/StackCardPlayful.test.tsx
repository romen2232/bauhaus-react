import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text } from "react-native";
import { StackCardPlayful } from "./StackCardPlayful";

const flat = (id: string, opts = {}) => StyleSheet.flatten(screen.getByTestId(id, opts).props.style);

describe("StackCardPlayful", () => {
  it("renders its body as Text and hides the spine from accessibility", async () => {
    await render(<StackCardPlayful testID="s">Room</StackCardPlayful>);
    expect(screen.getByText("Room").type).toBe("Text");
    expect(screen.getByTestId("s-spine", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
    expect(screen.queryByText("Room", { includeHiddenElements: false })).toBeTruthy();
  });

  it("pins the spine to the left edge", async () => {
    await render(<StackCardPlayful testID="s">Room</StackCardPlayful>);
    expect(flat("s-spine", { includeHiddenElements: true })).toMatchObject({ position: "absolute", top: 0, bottom: 0, left: 0 });
  });

  it("renders an action element, and wraps a string action in Text", async () => {
    await render(<StackCardPlayful action={<Text>+</Text>} testID="s">Room</StackCardPlayful>);
    expect(screen.getByText("+")).toBeTruthy();
    expect(screen.getByTestId("s-action")).toBeTruthy();
  });

  it("omits the action cell without an action", async () => {
    await render(<StackCardPlayful testID="s">Room</StackCardPlayful>);
    expect(screen.queryByTestId("s-action")).toBeNull();
    expect(screen.getByTestId("s").props.accessibilityRole).toBeUndefined();
  });

  it("defaults the spine to red and accepts a colour", async () => {
    await render(<StackCardPlayful testID="s">Room</StackCardPlayful>);
    expect(flat("s-spine", { includeHiddenElements: true }).backgroundColor).toBe(color.red);
    await render(<StackCardPlayful testID="t" color="blue">Room</StackCardPlayful>);
    expect(flat("t-spine", { includeHiddenElements: true }).backgroundColor).toBe(color.blue);
  });
});
