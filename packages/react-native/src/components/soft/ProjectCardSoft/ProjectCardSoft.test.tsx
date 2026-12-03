import { SOFT_HEX, color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { ProjectCardSoft } from "./ProjectCardSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

describe("ProjectCardSoft", () => {
  it("is one link named by its title, and hides the initial and arrow", async () => {
    await render(<ProjectCardSoft href="/a" initial="A" title="Atlas" description="Maps" testID="c" />);
    expect(screen.getByRole("link", { name: "Atlas" })).toBeTruthy();
    expect(screen.getByText("Atlas").props.accessibilityRole).toBe("header");
    for (const id of ["c-initial", "c-arrow"]) expect(screen.getByTestId(id, { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
    expect(screen.getByText("Maps").type).toBe("Text");
  });

  it("opens the URL after onPress and accepts headingLevel", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<ProjectCardSoft href="/a" initial="A" title="Atlas" headingLevel={2} onPress={onPress} />);
    await fireEvent.press(screen.getByRole("link"));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/a");
  });

  it("hides media from accessibility", async () => {
    await render(<ProjectCardSoft href="/a" initial="A" title="Atlas" media={<Text>Art</Text>} testID="c" />);
    expect(screen.getByTestId("c-media", { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
  });

  it("tones the initial block (default blue) and greys the media", async () => {
    await render(<ProjectCardSoft href="/a" initial="A" title="Atlas" media={<Text>Art</Text>} testID="c" />);
    expect(flat("c-initial").backgroundColor.toLowerCase()).toBe(SOFT_HEX.blue.toLowerCase());
    expect(flat("c-media").filter).toEqual([{ grayscale: 1 }]);
    expect(flat("c").backgroundColor).toBe(color.sand);
  });

  it("renders the Soft tag in its tone, pinned top-left", async () => {
    await render(<ProjectCardSoft href="/a" initial="A" title="Atlas" tag={{ label: "Busy", tone: "red" }} testID="c" />);
    const tag = screen.getByTestId("c-tag");
    expect(flat("c-tag")).toMatchObject({ position: "absolute", top: 16, left: 16 });
    expect(flat("c-tag").backgroundColor.toLowerCase()).toBe(SOFT_HEX.red.toLowerCase());
    expect(tag).toBeTruthy();
  });
});
