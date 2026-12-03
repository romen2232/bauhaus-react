import { BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ButtonSoft } from "./ButtonSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("ButtonSoft", () => {
  it("uses the shared defaults", async () => {
    expect(BUTTON_DEFAULTS.soft.variant).toBe("solid");
    await render(<ButtonSoft>Go</ButtonSoft>);
    expect(style().backgroundColor).toBe(color.charcoal);
  });

  it("fills the color variant with the default blue tone", async () => {
    await render(<ButtonSoft variant="color">Go</ButtonSoft>);
    expect(style().backgroundColor).toBe(color.blue);
  });

  it("renders the outline variant", async () => {
    await render(<ButtonSoft variant="outline">Go</ButtonSoft>);
    expect(style().backgroundColor).toBe("#f5cf8a");
  });
});
