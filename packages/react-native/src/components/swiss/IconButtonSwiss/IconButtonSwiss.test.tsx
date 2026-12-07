import { ICON_BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { IconButtonSwiss } from "./IconButtonSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("IconButtonSwiss", () => {
  it("is named by aria-label", async () => {
    await render(<IconButtonSwiss aria-label="Close">x</IconButtonSwiss>);
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  });

  it("is a square of the default size", async () => {
    await render(<IconButtonSwiss aria-label="Close">x</IconButtonSwiss>);
    expect(ICON_BUTTON_DEFAULTS.swiss.size).toBe("md");
    expect(style()).toMatchObject({ width: 44, height: 44 });
    expect(style().borderRadius).toBeUndefined();
  });

  it("calls onPress", async () => {
    const onPress = jest.fn();
    await render(<IconButtonSwiss aria-label="Close" onPress={onPress}>x</IconButtonSwiss>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("blocks presses when disabled", async () => {
    const onPress = jest.fn();
    await render(<IconButtonSwiss aria-label="Close" disabled onPress={onPress}>x</IconButtonSwiss>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).not.toHaveBeenCalled();
  });

  it("defaults to a solid square, like ButtonSwiss", async () => {
    await render(<IconButtonSwiss aria-label="a">x</IconButtonSwiss>);
    expect(style()).toMatchObject({ backgroundColor: color.ink });
    expect(style().borderRadius).toBeUndefined();
    expect(style().borderWidth).toBeUndefined();
  });

  it("draws the outline variant as a square 1px ink frame", async () => {
    await render(<IconButtonSwiss aria-label="a" variant="outline">x</IconButtonSwiss>);
    expect(style()).toMatchObject({ borderWidth: 1, borderColor: color.ink });
    expect(style().borderRadius).toBeUndefined();
  });
});
