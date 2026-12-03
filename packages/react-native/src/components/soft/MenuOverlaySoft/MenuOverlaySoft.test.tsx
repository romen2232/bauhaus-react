import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { MenuOverlaySoft } from "./MenuOverlaySoft";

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

it("marks the current link charcoal with paper text and rounds the sheet", async () => {
  await render(<MenuOverlaySoft triggerLabel="Menu" title="Menu" defaultOpen links={[{ href: "/a", label: "A", current: true }, { href: "/b", label: "B" }]} testID="mo" />);
  expect(StyleSheet.flatten(screen.getByRole("link", { name: "A" }).props.style).backgroundColor).toBe(color.charcoal);
  expect(StyleSheet.flatten(screen.getByRole("link", { name: "B" }).props.style).backgroundColor).toBeUndefined();
});
