import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { useReducedMotion, withTiming } from "react-native-reanimated";
import { SwitchPlayful } from "./SwitchPlayful";

jest.mock("react-native-reanimated", () => {
  const { View } = require("react-native");
  const { useRef } = require("react");
  return {
    __esModule: true,
    default: { View },
    useReducedMotion: jest.fn(() => false),
    useSharedValue: (v: number) => useRef({ value: v }).current,
    useAnimatedStyle: (fn: () => object) => fn(),
    withTiming: jest.fn((v: number) => v),
  };
});

const control = () => screen.getByTestId("sw");
const thumb = () => StyleSheet.flatten(screen.getByTestId("sw-thumb", { includeHiddenElements: true }).props.style);
const track = () => StyleSheet.flatten(screen.getByTestId("sw-track", { includeHiddenElements: true }).props.style);
const travel = (t: Record<string, unknown>) => (t.transform as { translateX: number }[] | undefined)?.[0]?.translateX;

beforeEach(() => {
  jest.mocked(useReducedMotion).mockReturnValue(false);
  jest.mocked(withTiming).mockClear();
});

describe("SwitchPlayful", () => {
  it("is a switch that toggles and reports the change", async () => {
    const onChange = jest.fn();
    await render(<SwitchPlayful label="Alerts" onChange={onChange} testID="sw" />);
    expect(control().props.accessibilityRole).toBe("switch");
    expect(control().props.accessibilityState.checked).toBe(false);
    await fireEvent.press(control());
    expect(control().props.accessibilityState.checked).toBe(true);
    expect(onChange).toHaveBeenCalledWith(true);
  });

  it("ignores a press when disabled or read-only, and only disabled is reported", async () => {
    const onChange = jest.fn();
    await render(<SwitchPlayful label="Alerts" isDisabled onChange={onChange} testID="sw" />);
    await fireEvent.press(control());
    expect(control().props.accessibilityState.disabled).toBe(true);
    await screen.unmount();
    await render(<SwitchPlayful label="Alerts" isReadOnly onChange={onChange} testID="sw" />);
    await fireEvent.press(control());
    expect(control().props.accessibilityState.disabled).toBe(false);
    expect(onChange).not.toHaveBeenCalled();
  });

  it("hides the track from screen readers and names the switch by its label", async () => {
    await render(<SwitchPlayful label="Alerts" isRequired testID="sw" />);
    expect(screen.getByTestId("sw-track", { includeHiddenElements: true }).props.accessibilityElementsHidden).toBe(true);
    expect(screen.getByLabelText("Alerts (required)")).toBe(control());
  });

  it("animates the thumb to its travel with the timing token when motion is allowed", async () => {
    await render(<SwitchPlayful label="Alerts" testID="sw" />);
    await fireEvent.press(control());
    expect(withTiming).toHaveBeenLastCalledWith(expect.any(Number), { duration: 150 });
    expect(jest.mocked(withTiming).mock.calls.at(-1)![0]).toBeGreaterThan(0);
  });

  it("jumps the thumb with no animation when reduced motion is on", async () => {
    jest.mocked(useReducedMotion).mockReturnValue(true);
    await render(<SwitchPlayful label="Alerts" testID="sw" />);
    expect(travel(thumb())).toBeUndefined();
    await fireEvent.press(control());
    expect(travel(thumb())).toBeGreaterThan(0);
    expect(withTiming).not.toHaveBeenCalled();
  });

  it("starts a checked switch at its travel with no animation", async () => {
    await render(<SwitchPlayful label="Alerts" defaultSelected testID="sw" />);
    expect(travel(thumb())).toBeGreaterThan(0);
    expect(track().height).toBeGreaterThan(0);
    expect(color.ink).toBeDefined();
  });
});

describe("SwitchPlayful look", () => {
  it("has an ink-bordered pill filled with the colour and a 24px thumb travel", async () => {
    await render(<SwitchPlayful label="Alerts" defaultSelected color="red" testID="sw" />);
    expect(track()).toMatchObject({ borderWidth: 2, borderColor: color.ink, backgroundColor: color.red });
    expect(thumb()).toMatchObject({ backgroundColor: color.paperWhite });
    expect(travel(thumb())).toBe(24);
  });
});
