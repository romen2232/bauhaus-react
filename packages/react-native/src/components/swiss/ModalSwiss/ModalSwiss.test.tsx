import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { ModalSwiss } from "./ModalSwiss";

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

it("has a 2px ink top rule on a white panel with square corners", async () => {
  await render(<ModalSwiss title="Edit" defaultOpen testID="m">Body</ModalSwiss>);
  const frame = StyleSheet.flatten(screen.getByTestId("m-frame").props.style);
  expect(frame.borderTopWidth).toBe(2);
  expect(frame.borderColor).toBe(color.ink);
  expect(frame.backgroundColor).toBe(color.paperWhite);
  expect(frame.borderRadius).toBeUndefined();
});
