import { ICON_BUTTON_DEFAULTS } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { IconButtonPlayful } from "./IconButtonPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const style = () => StyleSheet.flatten(screen.getByRole("button").props.style);

describe("IconButtonPlayful", () => {
  it("is named by aria-label", async () => {
    await render(<IconButtonPlayful aria-label="Close">x</IconButtonPlayful>);
    expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  });

  it("is a round square of the default size", async () => {
    await render(<IconButtonPlayful aria-label="Close">x</IconButtonPlayful>);
    expect(ICON_BUTTON_DEFAULTS.playful.size).toBe("md");
    expect(style()).toMatchObject({ width: 44, height: 44, borderRadius: 9999 });
  });

  it("calls onPress", async () => {
    const onPress = jest.fn();
    await render(<IconButtonPlayful aria-label="Close" onPress={onPress}>x</IconButtonPlayful>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it("blocks presses when disabled", async () => {
    const onPress = jest.fn();
    await render(<IconButtonPlayful aria-label="Close" disabled onPress={onPress}>x</IconButtonPlayful>);
    fireEvent.press(screen.getByRole("button"));
    expect(onPress).not.toHaveBeenCalled();
  });

  it("fills solid with ink and outlines the other", async () => {
    await render(<IconButtonPlayful aria-label="a">x</IconButtonPlayful>);
    expect(style().backgroundColor).toBe(color.ink);
    await render(<IconButtonPlayful aria-label="b" variant="outline">x</IconButtonPlayful>);
    expect(StyleSheet.flatten(screen.getByRole("button", { name: "b" }).props.style)).toMatchObject({ borderWidth: 2, backgroundColor: "transparent" });
  });
});
