import { color } from "@bauhaus/tokens";
import { act, fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { MenuOverlayPlayful } from "./MenuOverlayPlayful";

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

const links = [
  { href: "/home", label: "Home" },
  { href: "/work", label: "Work", current: true },
];
const ui = (props: Partial<React.ComponentProps<typeof MenuOverlayPlayful>> = {}) => (
  <MenuOverlayPlayful triggerLabel="Menu" title="Site menu" links={links} testID="mo" {...props} />
);
const open = async () => fireEvent.press(screen.getByRole("button", { name: "Menu" }));

beforeEach(() => {
  jest.mocked(useReducedMotion).mockReturnValue(true);
  jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
});

describe("MenuOverlayPlayful", () => {
  it("opens a full-screen overlay labelled by its title from the trigger button", async () => {
    await render(ui());
    expect(screen.queryByText("Work")).toBeNull();
    await open();
    expect(screen.getByTestId("mo-panel").props.accessibilityLabel).toBe("Site menu");
    expect(screen.getByText("Work")).toBeTruthy();
  });

  it("a link press opens its href and closes the overlay", async () => {
    await render(ui());
    await open();
    await fireEvent.press(screen.getByRole("link", { name: "Home" }));
    expect(Linking.openURL).toHaveBeenCalledWith("/home");
    expect(screen.queryByText("Work")).toBeNull();
  });

  it("only the current link is selected", async () => {
    await render(ui({ defaultOpen: true }));
    expect(screen.getByRole("link", { name: "Work" }).props.accessibilityState.selected).toBe(true);
    expect(screen.getByRole("link", { name: "Home" }).props.accessibilityState.selected).toBe(false);
    expect(StyleSheet.flatten(screen.getByRole("link", { name: "Work" }).props.style).backgroundColor).toBe(color.ink);
  });

  it("the close button closes it and reports it", async () => {
    const onOpenChange = jest.fn();
    await render(ui({ defaultOpen: true, onOpenChange }));
    await fireEvent.press(screen.getByRole("button", { name: "Close menu" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.queryByText("Work")).toBeNull();
  });

  it("Android back closes it", async () => {
    await render(ui({ defaultOpen: true }));
    await act(async () => screen.getByTestId("mo").parent?.props.onRequestClose());
    expect(screen.queryByText("Work")).toBeNull();
  });

  it("a controlled isOpen stays open until the parent flips it", async () => {
    const onOpenChange = jest.fn();
    await render(ui({ isOpen: true, onOpenChange }));
    await fireEvent.press(screen.getByRole("button", { name: "Close menu" }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
    expect(screen.getByText("Work")).toBeTruthy();
    await screen.rerender(ui({ isOpen: false, onOpenChange }));
    expect(screen.queryByText("Work")).toBeNull();
  });

  it("renders the secondary content", async () => {
    await render(ui({ defaultOpen: true, secondary: <Text>Say hi</Text> }));
    expect(screen.getByText("Say hi")).toBeTruthy();
  });
});
