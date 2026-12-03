import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { MenuOverlaySwiss } from "./MenuOverlaySwiss";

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

it("underlines the current link and leaves the others plain", async () => {
  await render(<MenuOverlaySwiss triggerLabel="Menu" title="Menu" defaultOpen links={[{ href: "/a", label: "A", current: true }, { href: "/b", label: "B" }]} testID="mo" />);
  const text = (name: string) => StyleSheet.flatten(screen.getByText(name).props.style);
  expect(text("A").textDecorationLine).toBe("underline");
  expect(text("B").textDecorationLine).toBeUndefined();
});
