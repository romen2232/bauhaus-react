import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ShapeMosaic } from "./ShapeMosaic";

const HID = { includeHiddenElements: true };

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => false),
    useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: (v: number) => v,
    withRepeat: (v: unknown) => v,
    cancelAnimation: jest.fn(),
    Easing: { linear: "linear" },
  };
});

const tiles = [
  { kind: "circle", color: "red" },
  { kind: "square", color: "blue", background: "yellow" },
  { kind: "triangle", color: "ink" },
  { kind: "bar", color: "navy", rotate: 90 },
] as const;

describe("ShapeMosaic", () => {
  it("lays four tiles out three to a row, each a square cell", async () => {
    await render(<ShapeMosaic testID="m" cols={3} tiles={[...tiles]} />);
    for (const i of [0, 1, 2, 3]) {
      const style = StyleSheet.flatten(screen.getByTestId(`m-cell-${i}`, HID).props.style);
      expect(style.width).toBe(`${100 / 3}%`);
      expect(style.aspectRatio).toBe(1);
      expect(style.overflow).toBe("hidden");
    }
  });

  it("puts each tile on its background, paper by default", async () => {
    await render(<ShapeMosaic testID="m" cols={2} tiles={[...tiles]} />);
    expect(StyleSheet.flatten(screen.getByTestId("m-cell-1", HID).props.style).backgroundColor).toBe(HEX.yellow);
    expect(StyleSheet.flatten(screen.getByTestId("m-cell-0", HID).props.style).backgroundColor).toBe(HEX.paper);
  });

  it("is hidden from accessibility", async () => {
    await render(<ShapeMosaic testID="m" cols={2} tiles={[...tiles]} />);
    expect(screen.getByTestId("m", HID).props.accessibilityElementsHidden).toBe(true);
  });
});
