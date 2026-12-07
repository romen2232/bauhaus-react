import { HEX } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { Ribbon } from "./Ribbon";

const HID = { includeHiddenElements: true };

describe("Ribbon", () => {
  it("repeats its text across the band and is hidden from accessibility", async () => {
    await render(<Ribbon testID="r" text="Go" />);
    expect(screen.getByText(Array(8).fill("Go").join(" — "), HID)).toBeTruthy();
    expect(screen.getByTestId("r", HID).props.accessibilityElementsHidden).toBe(true);
  });

  it("rotates the band by its angle and fills it with the colour", async () => {
    await render(<Ribbon testID="r" text="Go" angle={6} color="blue" />);
    const band = StyleSheet.flatten(screen.getByTestId("r-band", HID).props.style);
    expect(band.transform).toEqual([{ rotate: "6deg" }]);
    expect(band.backgroundColor).toBe(HEX.blue);
    expect(StyleSheet.flatten(screen.getByTestId("r", HID).props.style).overflow).toBe("hidden");
  });

  it("defaults to a red band at -12 degrees", async () => {
    await render(<Ribbon testID="r" text="Go" />);
    const band = StyleSheet.flatten(screen.getByTestId("r-band", HID).props.style);
    expect(band.transform).toEqual([{ rotate: "-12deg" }]);
    expect(band.backgroundColor).toBe(HEX.red);
  });

  it("has a minimum height of its own, so it shows in an unsized parent", async () => {
    await render(<Ribbon testID="r" text="Go" />);
    expect(StyleSheet.flatten(screen.getByTestId("r", HID).props.style).minHeight).toBe(96);
  });
});
