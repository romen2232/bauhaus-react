import { BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ButtonSwiss } from "./ButtonSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("ButtonSwiss", () => {
  it("uses the shared defaults", async () => {
    expect(BUTTON_DEFAULTS.swiss.variant).toBe("solid");
    await render(<ButtonSwiss>Go</ButtonSwiss>);
    expect(style().backgroundColor).toBe(color.ink);
  });

  it("renders the outline variant", async () => {
    await render(<ButtonSwiss variant="outline">Go</ButtonSwiss>);
    expect(style().backgroundColor).toBe("transparent");
  });

  it("is square at every size", async () => {
    for (const size of ["sm", "md", "lg"] as const) {
      const { unmount } = await render(<ButtonSwiss size={size}>Go</ButtonSwiss>);
      expect(style().borderRadius).toBeUndefined();
      await unmount();
    }
  });
});
