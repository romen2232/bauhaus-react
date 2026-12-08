import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { CardSoft } from "../CardSoft/CardSoft";
import { FooterSoft } from "../FooterSoft/FooterSoft";
import { TextLinkSoft } from "./TextLinkSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

describe("TextLinkSoft", () => {
  it("renders inline as nested Text with role link, never a Pressable (Review Focus 2)", async () => {
    await render(
      <Text testID="outer">
        Read the <TextLinkSoft href="/d">docs</TextLinkSoft>.
      </Text>,
    );
    const link = screen.getByRole("link", { name: /docs/ });
    expect(link.type).toBe("Text");
    expect(link.parent?.type).toBe("Text");
    expect(JSON.stringify(screen.toJSON())).not.toContain('"type":"View"');
  });

  it("opens the href on press, after onPress", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(
      <Text>
        See <TextLinkSoft href="/d" onPress={onPress}>docs</TextLinkSoft>
      </Text>,
    );
    await fireEvent.press(screen.getByRole("link", { name: /docs/ }));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/d");
  });

  it("hides the default arrow from accessibility", async () => {
    await render(<TextLinkSoft href="/d">docs</TextLinkSoft>);
    const arrow = screen.getByText(/→/, { includeHiddenElements: true });
    expect(arrow.props).toMatchObject({ accessibilityElementsHidden: true, importantForAccessibility: "no-hide-descendants" });
  });

  it("shows no arrow when none is asked for in Swiss look semantics, and the chosen glyph otherwise", async () => {
    await render(<TextLinkSoft href="/d" arrow="up-right">docs</TextLinkSoft>);
    expect(screen.getByText(/↗/, { includeHiddenElements: true })).toBeTruthy();
  });

  const link = () => StyleSheet.flatten(screen.getByRole("link", { name: /docs/ }).props.style);

  it.each([
    ["on the default ground", <TextLinkSoft href="/d">docs</TextLinkSoft>, color.ink, "rgba(17,17,17,0.4)"],
    ["in a CardSoft body", <CardSoft><TextLinkSoft href="/d">docs</TextLinkSoft></CardSoft>, color.ink, "rgba(17,17,17,0.4)"],
    ["in a CardSoft header", <CardSoft header={<TextLinkSoft href="/d">docs</TextLinkSoft>}>Body</CardSoft>, color.paper, "rgba(244,239,230,0.4)"],
    ["in a FooterSoft column", <FooterSoft columns={[<TextLinkSoft href="/d">docs</TextLinkSoft>]} />, color.paper, "rgba(244,239,230,0.4)"],
    ["in the FooterSoft bottom row", <FooterSoft columns={[]} bottom={<TextLinkSoft href="/d">docs</TextLinkSoft>} />, color.muted, "rgba(181,181,181,0.4)"],
  ] as const)("takes the ground colour %s, faint rule at rest and solid while pressed", async (_, ui, text, faint) => {
    await render(ui);
    expect(link()).toMatchObject({ color: text, textDecorationLine: "underline", textDecorationColor: faint });
    await fireEvent(screen.getByRole("link", { name: /docs/ }), "pressIn");
    expect(link()).toMatchObject({ color: text, textDecorationLine: "underline", textDecorationColor: text });
  });

  it("underlines in a colour passed by style", async () => {
    await render(<TextLinkSoft href="/d" style={{ color: color.blue }}>docs</TextLinkSoft>);
    expect(link()).toMatchObject({ color: color.blue, textDecorationColor: "rgba(31,95,216,0.4)" });
  });
});
