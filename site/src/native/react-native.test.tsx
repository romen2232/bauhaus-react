import { render, screen } from "@testing-library/react";
import { Linking, Pressable, Text, View, codegenNativeComponent } from "./react-native";

test("maps accessibilityState onto ARIA, which react-native-web no longer does", () => {
  render(
    <Pressable role="switch" accessibilityLabel="Wifi" accessibilityState={{ checked: true }}>
      <Text>Wifi</Text>
    </Pressable>,
  );
  const control = screen.getByRole("switch", { name: "Wifi" });
  expect(control).toHaveAttribute("aria-checked", "true");
});

test("maps accessibilityValue onto ARIA", () => {
  render(<View role="progressbar" accessibilityLabel="Upload" accessibilityValue={{ min: 0, max: 10, now: 4, text: "4 of 10" }} />);
  const bar = screen.getByRole("progressbar", { name: "Upload" });
  expect(bar).toHaveAttribute("aria-valuenow", "4");
  expect(bar).toHaveAttribute("aria-valuemax", "10");
  expect(bar).toHaveAttribute("aria-valuetext", "4 of 10");
});

test("an explicit aria prop wins over the mapped one", () => {
  render(<View role="checkbox" accessibilityLabel="A" aria-checked="mixed" accessibilityState={{ checked: true }} />);
  expect(screen.getByRole("checkbox", { name: "A" })).toHaveAttribute("aria-checked", "mixed");
});

test("Linking rejects an in-app href, as a device does, instead of opening a tab", async () => {
  const open = vi.spyOn(window, "open").mockImplementation(() => null);
  await expect(Linking.openURL("home")).rejects.toThrow("Cannot open home");
  expect(open).not.toHaveBeenCalled();
  open.mockRestore();
});

test("native-only view declarations import cleanly and refuse to mount", () => {
  const Circle = codegenNativeComponent("RNSVGCircle");
  expect(() => Circle()).toThrow("Native component RNSVGCircle is not available in react-native-web");
});

test("maps the native ways of hiding a view from screen readers onto aria-hidden", () => {
  render(
    <View testID="root">
      <View testID="ios" accessibilityElementsHidden />
      <View testID="android" importantForAccessibility="no-hide-descendants" />
      <View testID="shown" importantForAccessibility="yes" />
    </View>,
  );
  expect(screen.getByTestId("ios")).toHaveAttribute("aria-hidden", "true");
  expect(screen.getByTestId("android")).toHaveAttribute("aria-hidden", "true");
  expect(screen.getByTestId("shown")).not.toHaveAttribute("aria-hidden");
});

test("keeps live regions, which react-native-web maps itself", () => {
  render(<View testID="live" accessibilityLiveRegion="polite" />);
  expect(screen.getByTestId("live")).toHaveAttribute("aria-live", "polite");
});
