import { SHAPE_PATHS } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { cancelAnimation, useReducedMotion, withRepeat } from "react-native-reanimated";
import { svgColor, svgNodes, svgProps } from "../../../test/svg-props";
import { Shape } from "./Shape";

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

describe("Shape", () => {
  it("draws the kind's path in the colour and is hidden from accessibility", async () => {
    await render(<Shape testID="s" kind="triangle" color="blue" />);
    expect(svgProps("s-path").d).toBe(SHAPE_PATHS.triangle);
    expect(svgProps("s-path").fill).toEqual(svgColor(HEX.blue));
    expect(screen.getByTestId("s", HID).props.accessibilityElementsHidden).toBe(true);
    expect(screen.queryByRole("image")).toBeNull();
  });

  it("outlines with a 2px non-scaling stroke and no fill", async () => {
    await render(<Shape testID="s" kind="circle" color="blue" fill="outline" />);
    const path = svgProps("s-path");
    expect(path.fill).toBeNull();
    expect(path.stroke).toEqual(svgColor(HEX.blue));
    expect(path.strokeWidth).toBe(2);
    expect(path.vectorEffect).toBe(1); // the host maps "non-scaling-stroke" to 1
  });

  it("fills a pattern clipped to the shape", async () => {
    await render(<Shape testID="s" kind="circle" color="red" fill="pattern" pattern="checker" />);
    expect(svgProps("s-clip-path").d).toBe(SHAPE_PATHS.circle);
    expect(svgNodes("RNSVGPattern")[0]!.width).toBeGreaterThan(0);
  });

  it("rotates 270 as -90 degrees", async () => {
    await render(<Shape testID="s" kind="triangle" rotate={270} />);
    expect(StyleSheet.flatten(screen.getByTestId("s", HID).props.style)).toMatchObject({ transform: [{ rotate: "-90deg" }] });
  });

  it("does not start the spin under reduced motion", async () => {
    (useReducedMotion as jest.Mock).mockReturnValue(true);
    await render(<Shape testID="s" kind="circle" spin />);
    expect(withRepeat).not.toHaveBeenCalled();
  });

  it("spins otherwise, and cancels the loop on unmount", async () => {
    const { unmount } = await render(<Shape testID="s" kind="circle" spin />);
    expect(withRepeat).toHaveBeenCalledTimes(1);
    (cancelAnimation as jest.Mock).mockClear();
    await unmount();
    expect(cancelAnimation).toHaveBeenCalled();
  });

  it("does not spin by default", async () => {
    await render(<Shape testID="s" kind="circle" />);
    expect(withRepeat).not.toHaveBeenCalled();
  });
});
