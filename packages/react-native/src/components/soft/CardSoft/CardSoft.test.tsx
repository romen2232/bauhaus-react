import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet } from "react-native";
import { CardSoft } from "./CardSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("CardSoft", () => {
  it("renders string and number header, footer and body as Text in the colour of their ground", async () => {
    await render(<CardSoft header="Q3" footer={2024}>Body</CardSoft>);
    const expected = { Q3: color.paper, "2024": color.charcoal, Body: color.ink };
    for (const [t, c] of Object.entries(expected)) {
      const node = screen.getByText(t);
      expect(node.type).toBe("Text");
      expect([t, StyleSheet.flatten(node.props.style).color]).toEqual([t, c]);
    }
  });

  it("is a paper surface with a charcoal outline and a charcoal header block", async () => {
    await render(<CardSoft testID="card" header="Q3">Body</CardSoft>);
    expect(StyleSheet.flatten(screen.getByTestId("card").props.style)).toMatchObject({ backgroundColor: color.paper, borderColor: color.charcoal, borderWidth: 1 });
    expect(StyleSheet.flatten(screen.getByTestId("card-header").props.style)).toMatchObject({ backgroundColor: color.charcoal });
  });

  it("puts one red circle in the header, hidden from assistive technology", async () => {
    await render(<CardSoft testID="card" header="Q3">Body</CardSoft>);
    const decor = screen.getByTestId("card-decor", { includeHiddenElements: true });
    expect(StyleSheet.flatten(decor.props.style)).toMatchObject({ backgroundColor: color.red, position: "absolute" });
    expect(decor.props.accessibilityElementsHidden).toBe(true);
    expect(decor.props.importantForAccessibility).toBe("no-hide-descendants");
    expect(decor.props.pointerEvents).toBe("none");
    expect(screen.queryByTestId("card-cap", { includeHiddenElements: true })).toBeNull();
  });

  it("lays a long unbreakable header out inside the padded header, clear of the circle (RN Text breaks long words)", async () => {
    const url = "https://example.com/a-very-long-unbreakable-path-without-any-spaces-at-all";
    await render(<CardSoft testID="card" header={url}>Body</CardSoft>);
    const header = screen.getByTestId("card-header");
    expect(StyleSheet.flatten(header.props.style)).toMatchObject({ padding: 24, paddingEnd: 64, overflow: "hidden" });
    const text = screen.getByText(url);
    expect(text.props.numberOfLines).toBeUndefined();
    expect(StyleSheet.flatten(screen.getByTestId("card-decor", { includeHiddenElements: true }).props.style)).toMatchObject({ width: 80, top: -32, end: -32 });
  });

  it("has no role and no header or footer wrapper without them, only a hidden charcoal cap", async () => {
    await render(<CardSoft testID="card">Body</CardSoft>);
    expect(screen.getByTestId("card").props.accessibilityRole).toBeUndefined();
    expect(screen.queryByRole("link")).toBeNull();
    expect(screen.queryByTestId("card-header")).toBeNull();
    expect(screen.queryByTestId("card-footer")).toBeNull();
    expect(screen.queryByTestId("card-decor", { includeHiddenElements: true })).toBeNull();
    const cap = screen.getByTestId("card-cap", { includeHiddenElements: true });
    expect(StyleSheet.flatten(cap.props.style)).toMatchObject({ backgroundColor: color.charcoal });
    expect(cap.props.accessibilityElementsHidden).toBe(true);
  });

  it.each([
    ["null", null],
    ["false", false],
    ["an empty string", ""],
  ] as const)("renders no header or footer wrapper for %s, only the cap", async (_, empty) => {
    await render(<CardSoft testID="card" header={empty} footer={empty}>Body</CardSoft>);
    expect(screen.queryByTestId("card-header")).toBeNull();
    expect(screen.queryByTestId("card-footer")).toBeNull();
    expect(screen.getByTestId("card-cap", { includeHiddenElements: true })).toBeTruthy();
  });

  it("keeps a zero header and footer", async () => {
    await render(<CardSoft testID="card" header={0} footer={0}>Body</CardSoft>);
    expect(screen.getByTestId("card-header")).toBeTruthy();
    expect(screen.getByTestId("card-footer")).toBeTruthy();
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

  it("turns white with an ink outline while a link is pressed", async () => {
    await render(<CardSoft href="/x">Body</CardSoft>);
    const style = () => StyleSheet.flatten(screen.getByRole("link").props.style);
    expect(style()).toMatchObject({ backgroundColor: color.paper, borderColor: color.charcoal });
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(style()).toMatchObject({ backgroundColor: color.paperWhite, borderColor: color.ink });
  });
});
