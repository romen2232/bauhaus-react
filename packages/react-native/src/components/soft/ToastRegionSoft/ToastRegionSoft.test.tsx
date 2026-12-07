import { color } from "@bauhaus/tokens";
import { act, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { createToastQueue } from "@bauhaus/core";
import { ToastRegionSoft } from "./ToastRegionSoft";

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => true),
    useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: (v: number) => v,
  };
});

it("draws a tone dot as the marker, red for tone red", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSoft queue={q} testID="r" />);
  await act(async () => void q({ title: "Saved", tone: "red", timeout: 60_000 }));
  expect(StyleSheet.flatten(screen.getByTestId("r-marker-0", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.red);
  expect(StyleSheet.flatten(screen.getByTestId("r-frame-0").props.style).backgroundColor).toBe(color.charcoal);
});

it("falls back to the neutral dot for a tone it does not know (a Playful-only colour)", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSoft queue={q} testID="r" />);
  await act(async () => void q({ title: "Saved", tone: "pink", timeout: 60_000 }));
  expect(StyleSheet.flatten(screen.getByTestId("r-marker-0", { includeHiddenElements: true }).props.style).backgroundColor).toBe(color.paper);
});
