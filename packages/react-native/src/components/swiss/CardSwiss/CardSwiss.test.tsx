import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet } from "react-native";
import { CardSwiss } from "./CardSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("CardSwiss", () => {
  it("renders string and number header, footer and body as Text with the card text colour (Review Focus 1)", async () => {
    await render(<CardSwiss header="Q3" footer={2024}>Body</CardSwiss>);
    for (const t of ["Q3", "2024", "Body"]) {
      const node = screen.getByText(t);
      expect(node.type).toBe("Text");
      // The Swiss footer is muted, like on web; header and body inherit the card ink.
      expect(StyleSheet.flatten(node.props.style).color).toBe(t === "2024" ? color.mutedText : color.ink);
    }
  });

  it("has no role and no header or footer wrapper without them", async () => {
    await render(<CardSwiss testID="card">Body</CardSwiss>);
    expect(screen.getByTestId("card").props.accessibilityRole).toBeUndefined();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByTestId("card-header")).toBeNull();
    expect(screen.queryByTestId("card-footer")).toBeNull();
  });

  it("keeps element headers as they are", async () => {
    await render(<CardSwiss header={<></>} testID="card">Body</CardSwiss>);
    expect(screen.getByTestId("card-header")).toBeTruthy();
  });

  it("is one link with href that opens the URL after onPress", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<CardSwiss href="/x" onPress={onPress} header="Read">Body</CardSwiss>);
    const link = screen.getByRole("link");
    await fireEvent.press(link);
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/x");
    expect(screen.getByText("Body")).toBeTruthy();
  });

  it("turns the border ink while a link is pressed", async () => {
    await render(<CardSwiss href="/x">Body</CardSwiss>);
    const border = () => StyleSheet.flatten(screen.getByRole("link").props.style).borderColor;
    expect(border()).toBe(color.rule);
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(border()).toBe(color.ink);
  });
});
