import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet } from "react-native";
import { CardSoft } from "./CardSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("CardSoft", () => {
  it("renders string and number header, footer and body as Text with the card text colour (Review Focus 1)", async () => {
    await render(<CardSoft header="Q3" footer={2024}>Body</CardSoft>);
    for (const t of ["Q3", "2024", "Body"]) {
      const node = screen.getByText(t);
      expect(node.type).toBe("Text");
      expect(StyleSheet.flatten(node.props.style).color).toBe(color.paper);
    }
  });

  it("has no role and no header or footer wrapper without them", async () => {
    await render(<CardSoft testID="card">Body</CardSoft>);
    expect(screen.getByTestId("card").props.accessibilityRole).toBeUndefined();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByTestId("card-header")).toBeNull();
    expect(screen.queryByTestId("card-footer")).toBeNull();
  });

  it("keeps element headers as they are", async () => {
    await render(<CardSoft header={<></>} testID="card">Body</CardSoft>);
    expect(screen.getByTestId("card-header")).toBeTruthy();
  });

  it("is one link with href that opens the URL after onPress", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<CardSoft href="/x" onPress={onPress} header="Read">Body</CardSoft>);
    const link = screen.getByRole("link");
    await fireEvent.press(link);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/x");
    expect(screen.getByText("Body")).toBeTruthy();
  });

  it("darkens the charcoal surface while a link is pressed", async () => {
    await render(<CardSoft href="/x">Body</CardSoft>);
    const bg = () => StyleSheet.flatten(screen.getByRole("link").props.style).backgroundColor;
    const before = bg();
    expect(before).toBe(color.charcoal);
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(bg()).not.toBe(before);
  });
});
