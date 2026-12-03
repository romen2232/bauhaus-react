import { fireEvent, render, screen } from "@testing-library/react-native";
import { Text } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { NativeOverlay, type NativeOverlayProps } from "./NativeOverlay";

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => false),
    useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: (v: number) => v,
  };
});

const motion = { durationMs: 150, fromY: -12, fade: true } as const;
const onRequestClose = jest.fn();
const onScrimPress = jest.fn();
const ui = (props: Partial<NativeOverlayProps> = {}) => (
  <NativeOverlay isOpen reducedMotion={false} onRequestClose={onRequestClose} onScrimPress={onScrimPress} motion={motion} accessibilityLabel="Edit" testID="ov" {...props}>
    <Text>Body</Text>
  </NativeOverlay>
);

beforeEach(() => {
  jest.mocked(useReducedMotion).mockReturnValue(false);
  onRequestClose.mockClear();
  onScrimPress.mockClear();
});

it("renders nothing while closed", async () => {
  await render(ui({ isOpen: false }));
  expect(screen.queryByText("Body")).toBeNull();
});

it("a scrim press calls onScrimPress and not onRequestClose", async () => {
  await render(ui());
  await fireEvent.press(screen.getByTestId("ov-scrim", { includeHiddenElements: true }));
  expect(onScrimPress).toHaveBeenCalledTimes(1);
  expect(onRequestClose).not.toHaveBeenCalled();
});

it("forwards onRequestClose to the Modal", async () => {
  await render(ui());
  const modal = screen.getByTestId("ov").parent;
  expect(modal?.props.onRequestClose).toBe(onRequestClose);
});

it("marks the panel modal and labels it", async () => {
  await render(ui());
  const panel = screen.getByTestId("ov-panel");
  expect(panel.props.accessibilityViewIsModal).toBe(true);
  expect(panel.props.accessibilityLabel).toBe("Edit");
});

it("unmounts at once when closed with reduced motion", async () => {
  await render(ui({ reducedMotion: true }));
  expect(screen.getByText("Body")).toBeTruthy();
  await screen.rerender(ui({ reducedMotion: true, isOpen: false }));
  expect(screen.queryByText("Body")).toBeNull();
});
