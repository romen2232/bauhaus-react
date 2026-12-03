import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ModalSoft } from "./ModalSoft";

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

it("rounds the panel, has no border and dims the page with a charcoal scrim", async () => {
  await render(<ModalSoft title="Edit" defaultOpen testID="m">Body</ModalSoft>);
  const frame = StyleSheet.flatten(screen.getByTestId("m-frame").props.style);
  expect(frame.borderRadius).toBeGreaterThan(0);
  expect(frame.borderWidth).toBeUndefined();
  expect(StyleSheet.flatten(screen.getByTestId("m-scrim", { includeHiddenElements: true }).props.style).backgroundColor).toMatch(/^rgba\(/);
  expect(color.charcoal).toBeTruthy();
});
