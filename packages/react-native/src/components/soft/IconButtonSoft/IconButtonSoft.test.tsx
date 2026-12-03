import { ICON_BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { IconButtonSoft } from "./IconButtonSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("IconButtonSoft", () => {
  it("is named by aria-label", async () => {
    await render(<IconButtonSoft aria-label="Close">x</IconButtonSoft>);
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  });

  it("is a round square of the default size", async () => {
    await render(<IconButtonSoft aria-label="Close">x</IconButtonSoft>);
    expect(ICON_BUTTON_DEFAULTS.soft.size).toBe("md");
    expect(style()).toMatchObject({ width: 44, height: 44, borderRadius: 9999 });
  });

  it("calls onPress", async () => {
    const onPress = jest.fn();
    await render(<IconButtonSoft aria-label="Close" onPress={onPress}>x</IconButtonSoft>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("blocks presses when disabled", async () => {
    const onPress = jest.fn();
    await render(<IconButtonSoft aria-label="Close" disabled onPress={onPress}>x</IconButtonSoft>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).not.toHaveBeenCalled();
  });

  it("fills outline with sand and solid with charcoal", async () => {
    await render(<IconButtonSoft aria-label="a" variant="outline">x</IconButtonSoft>);
    expect(style().backgroundColor).toBe(color.sand);
    await render(<IconButtonSoft aria-label="b">x</IconButtonSoft>);
    expect(StyleSheet.flatten(screen.getByRole("button", { name: "b" }).props.style).backgroundColor).toBe(color.charcoal);
  });
});
