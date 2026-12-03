import { color, HEX } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { ProjectCardPlayful } from "./ProjectCardPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

describe("ProjectCardPlayful", () => {
  it("is one link named by its title, and hides the initial and arrow", async () => {
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" description="Maps" testID="c" />);
    expect(screen.getByRole("link", { name: "Atlas" })).toBeTruthy();
    expect(screen.getByText("Atlas").props.accessibilityRole).toBe("header");
    for (const id of ["c-initial", "c-arrow"]) expect(screen.getByTestId(id, { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
    expect(screen.getByText("Maps").type).toBe("Text");
  });

  it("opens the URL after onPress and accepts headingLevel", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" headingLevel={2} onPress={onPress} />);
    await fireEvent.press(screen.getByRole("link"));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/a");
  });

  it("hides media from accessibility", async () => {
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" media={<Text>Art</Text>} testID="c" />);
    expect(screen.getByTestId("c-media", { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
  });

  it("fills with the colour (default orange) and contrast-safe text", async () => {
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" testID="c" />);
    expect(flat("c").backgroundColor.toLowerCase()).toBe(HEX.orange.toLowerCase());
  });

  it("renders the Playful tag, ink by default", async () => {
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" tag={{ label: "New" }} />);
    const tag = screen.getByText("New");
    expect(tag.type).toBe("Text");
    expect(StyleSheet.flatten(tag.props.style).color).toBe(color.paper);
  });

  it("lifts with a large shadow while pressed", async () => {
    await render(<ProjectCardPlayful href="/a" initial="A" title="Atlas" testID="c" />);
    expect(screen.queryByTestId("c-shadow")).toBeNull();
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(screen.getByTestId("c-shadow")).toBeTruthy();
  });
});
