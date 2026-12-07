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

it("renders the close button by default, inset from the end edge by the toast padding", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSwiss queue={q} testID="r" />);
  await act(async () => void q({ title: "x", timeout: 60_000 }));
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(20);
});

it("a toast with dismissible false has no close button and the queue can still close it", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSwiss queue={q} testID="r" />);
  let id = "";
  await act(async () => void (id = q({ title: "Locked", dismissible: false, timeout: 60_000 })));
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(screen.queryByTestId("r-controls-0")).toBeNull();
  await act(async () => q.close(id));
  expect(screen.queryByText("Locked")).toBeNull();
});

it("a toast with dismissible false and an action keeps the inset controls with only the action", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSwiss queue={q} testID="r" />);
  await act(async () => void q({ title: "Locked", dismissible: false, action: { label: "Undo", onAction: () => {} } }));
  expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(20);
});
