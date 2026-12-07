import { color } from "@bauhaus/tokens";
import { act, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { createToastQueue } from "@bauhaus/core";
import { ToastRegionSwiss } from "./ToastRegionSwiss";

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

it("has a 2px ink top rule over a 1px rule frame on a paper-white toast", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSwiss queue={q} testID="r" />);
  await act(async () => void q({ title: "Saved", timeout: 60_000 }));
  const frame = StyleSheet.flatten(screen.getByTestId("r-frame-0").props.style);
  expect(frame).toMatchObject({
    borderTopWidth: 2,
    borderTopColor: color.ink,
    borderLeftWidth: 1,
    borderRightWidth: 1,
    borderBottomWidth: 1,
    borderColor: color.rule,
    backgroundColor: color.paperWhite,
  });
});
