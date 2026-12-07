import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { SkewBar } from "./SkewBar";

const HID = { includeHiddenElements: true };

describe("SkewBar", () => {
  it("renders one skewed bar, with its label counter-skewed", async () => {
    await render(<SkewBar testID="b" color="blue" label="New" />);
    expect(StyleSheet.flatten(screen.getByTestId("b-bar", HID).props.style)).toMatchObject({ backgroundColor: HEX.blue, transform: [{ skewX: "-12deg" }] });
    expect(screen.queryByTestId("b-shadow", HID)).toBeNull();
    expect(StyleSheet.flatten(screen.getByText("New", HID).props.style).transform).toEqual([{ skewX: "12deg" }]);
  });

  it("adds a second bar behind it, offset 8 px, with a shadow colour", async () => {
    await render(<SkewBar testID="b" shadowColor="ink" />);
    const shadow = StyleSheet.flatten(screen.getByTestId("b-shadow", HID).props.style);
    expect(shadow.backgroundColor).toBe(HEX.ink);
    expect(shadow.transform).toEqual([{ translateX: 8 }, { translateY: 8 }, { skewX: "-12deg" }]);
  });

  it("is hidden from accessibility and yellow by default", async () => {
    await render(<SkewBar testID="b" />);
    expect(screen.getByTestId("b", HID).props.accessibilityElementsHidden).toBe(true);
    expect(StyleSheet.flatten(screen.getByTestId("b-bar", HID).props.style).backgroundColor).toBe(HEX.yellow);
  });
});
