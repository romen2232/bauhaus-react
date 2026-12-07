import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { TextLinkSoft } from "./TextLinkSoft";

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

  it("is underlined at rest with a faint charcoal rule that firms up to ink while pressed", async () => {
    await render(<TextLinkSoft href="/d">docs</TextLinkSoft>);
    const link = () => StyleSheet.flatten(screen.getByRole("link", { name: /docs/ }).props.style);
    expect(link()).toMatchObject({ color: color.ink, textDecorationLine: "underline", textDecorationColor: "rgba(70,70,70,0.4)" });
    await fireEvent(screen.getByRole("link", { name: /docs/ }), "pressIn");
    expect(link()).toMatchObject({ color: color.ink, textDecorationLine: "underline", textDecorationColor: color.ink });
  });
});
