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

it("renders the close button by default, inset from the end edge by the toast padding", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSoft queue={q} testID="r" />);
  await act(async () => void q({ title: "x", timeout: 60_000 }));
  expect(screen.getByRole("button", { name: "Close" })).toBeTruthy();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(24);
});

it("a toast with dismissible false has no close button and the queue can still close it", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSoft queue={q} testID="r" />);
  let id = "";
  await act(async () => void (id = q({ title: "Locked", dismissible: false, timeout: 60_000 })));
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(screen.queryByTestId("r-controls-0")).toBeNull();
  await act(async () => q.close(id));
  expect(screen.queryByText("Locked")).toBeNull();
});

it("a toast with dismissible false and an action keeps the inset controls with only the action", async () => {
  const q = createToastQueue();
  await render(<ToastRegionSoft queue={q} testID="r" />);
  await act(async () => void q({ title: "Locked", dismissible: false, action: { label: "Undo", onAction: () => {} } }));
  expect(screen.getByRole("button", { name: "Undo" })).toBeTruthy();
  expect(screen.queryByRole("button", { name: "Close" })).toBeNull();
  expect(StyleSheet.flatten(screen.getByTestId("r-controls-0").props.style).paddingEnd).toBe(24);
});
