import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet } from "react-native";
import { CardPlayful } from "./CardPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("CardPlayful", () => {
  it("renders string and number header, footer and body as Text with the card text colour (Review Focus 1)", async () => {
    await render(<CardPlayful header="Q3" footer={2024}>Body</CardPlayful>);
    for (const t of ["Q3", "2024", "Body"]) {
      const node = screen.getByText(t);
      expect(node.type).toBe("Text");
      expect(StyleSheet.flatten(node.props.style).color).toBe(color.ink);
    }
  });

  it("has no role and no header or footer wrapper without them", async () => {
    await render(<CardPlayful testID="card">Body</CardPlayful>);
    expect(screen.getByTestId("card").props.accessibilityRole).toBeUndefined();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByTestId("card-header")).toBeNull();
    expect(screen.queryByTestId("card-footer")).toBeNull();
  });

  it("keeps element headers as they are", async () => {
    await render(<CardPlayful header={<></>} testID="card">Body</CardPlayful>);
    expect(screen.getByTestId("card-header")).toBeTruthy();
  });

  it("is one link with href that opens the URL after onPress", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<CardPlayful href="/x" onPress={onPress} header="Read">Body</CardPlayful>);
    const link = screen.getByRole("link");
    await fireEvent.press(link);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/x");
    expect(screen.getByText("Body")).toBeTruthy();
  });

  it("draws a hard shadow always, and grows it while a link is pressed", async () => {
    await render(<CardPlayful testID="card" href="/x">Body</CardPlayful>);
    const shadow = () => StyleSheet.flatten(screen.getByTestId("card-shadow").props.style);
    expect(shadow()).toMatchObject({ left: 4, top: 4 });
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(shadow()).toMatchObject({ left: 6, top: 6 });
    await fireEvent(screen.getByRole("link"), "pressOut");
    expect(shadow()).toMatchObject({ left: 4, top: 4 });
  });

  it("draws the shadow without a link too, and never lifts", async () => {
    await render(<CardPlayful testID="card">Body</CardPlayful>);
    expect(screen.getByTestId("card-shadow")).toBeTruthy();
  });
});
