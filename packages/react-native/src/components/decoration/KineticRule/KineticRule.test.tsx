import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { cancelAnimation, useReducedMotion, withRepeat } from "react-native-reanimated";
import { KineticRule } from "./KineticRule";

const HID = { includeHiddenElements: true };

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => false),
    useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: jest.fn((to: number) => to),
    withRepeat: jest.fn((anim: unknown) => anim),
    cancelAnimation: jest.fn(),
    Easing: { linear: "linear" },
  };
});

beforeEach(() => {
  jest.clearAllMocks();
  (useReducedMotion as jest.Mock).mockReturnValue(false);
});

describe("KineticRule", () => {
  it("is a 12 px tall hidden row with a 2 px rule and a 12 px dot in the colour", async () => {
    await render(<KineticRule testID="k" color="red" />);
    expect(StyleSheet.flatten(screen.getByTestId("k", HID).props.style)).toMatchObject({ height: 12, width: "100%" });
    expect(StyleSheet.flatten(screen.getByTestId("k-rule", HID).props.style)).toMatchObject({ height: 2, backgroundColor: HEX.red });
    expect(StyleSheet.flatten(screen.getByTestId("k-dot", HID).props.style)).toMatchObject({ width: 12, height: 12, borderRadius: 6, backgroundColor: HEX.red });
    expect(screen.getByTestId("k", HID).props.accessibilityElementsHidden).toBe(true);
  });

  it("runs two loops, and cancels both on unmount", async () => {
    const { unmount } = await render(<KineticRule testID="k" />);
    expect(withRepeat).toHaveBeenCalledTimes(2);
    (cancelAnimation as jest.Mock).mockClear();
    await unmount();
    expect(cancelAnimation).toHaveBeenCalledTimes(2);
  });

  it("starts no loop under reduced motion: the rule is full width and the dot rests at the start", async () => {
    (useReducedMotion as jest.Mock).mockReturnValue(true);
    await render(<KineticRule testID="k" />);
    expect(withRepeat).not.toHaveBeenCalled();
    expect(StyleSheet.flatten(screen.getByTestId("k-rule", HID).props.style).transform).toEqual([{ scaleX: 1 }]);
    expect(StyleSheet.flatten(screen.getByTestId("k-dot", HID).props.style).left).toBe("0%");
  });

  it("starts the rule at 0.4 of its width", async () => {
    await render(<KineticRule testID="k" />);
    expect(StyleSheet.flatten(screen.getByTestId("k-rule", HID).props.style).transform).toEqual([{ scaleX: 0.4 }]);
  });
});
