import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { cancelAnimation, useReducedMotion, withRepeat } from "react-native-reanimated";
import { svgNodes } from "../../../test/svg-props";
import { Stamp } from "./Stamp";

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

describe("Stamp", () => {
  it("is one image named by its text, 128 px round, in the colour", async () => {
    await render(<Stamp testID="s" text="Since 2019" color="blue" />);
    const stamp = screen.getByRole("image", { name: "Since 2019" });
    expect(StyleSheet.flatten(stamp.props.style)).toMatchObject({ width: 128, height: 128, borderRadius: 64, borderWidth: 2, backgroundColor: HEX.blue });
  });

  it("gives every stamp its own path id", async () => {
    await render(
      <>
        <Stamp text="One" />
        <Stamp text="Two" />
      </>,
    );
    const [a, b] = svgNodes("RNSVGPath").map((n) => n.name);
    expect(a).toBeTruthy();
    expect(a).not.toBe(b);
  });

  it("does not start the spin under reduced motion", async () => {
    (useReducedMotion as jest.Mock).mockReturnValue(true);
    await render(<Stamp text="Spin" spin />);
    expect(withRepeat).not.toHaveBeenCalled();
  });

  it("spins otherwise and cancels on unmount; it does not spin by default", async () => {
    const { unmount } = await render(<Stamp text="Spin" spin />);
    expect(withRepeat).toHaveBeenCalledTimes(1);
    (cancelAnimation as jest.Mock).mockClear();
    await unmount();
    expect(cancelAnimation).toHaveBeenCalled();
    jest.clearAllMocks();
    await render(<Stamp text="Still" />);
    expect(withRepeat).not.toHaveBeenCalled();
  });
});
