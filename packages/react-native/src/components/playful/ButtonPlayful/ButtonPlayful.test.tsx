import { BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ButtonPlayful } from "./ButtonPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("ButtonPlayful", () => {
  it("uses the shared defaults", async () => {
    expect(BUTTON_DEFAULTS.playful.variant).toBe("solid");
    await render(<ButtonPlayful>Go</ButtonPlayful>);
    expect(style().backgroundColor).toBe(color.ink);
  });

  it("fills the color variant with the default yellow", async () => {
    await render(<ButtonPlayful variant="color">Go</ButtonPlayful>);
    expect(style().backgroundColor).toBe(color.yellow);
  });

  it("renders the outline variant", async () => {
    await render(<ButtonPlayful variant="outline">Go</ButtonPlayful>);
    expect(style().backgroundColor).toBe("transparent");
  });
});
