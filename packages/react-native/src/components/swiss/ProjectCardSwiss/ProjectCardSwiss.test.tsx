import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { ProjectCardSwiss } from "./ProjectCardSwiss";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));

const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

describe("ProjectCardSwiss", () => {
  it("is one link named by its title, and hides the initial and arrow", async () => {
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" description="Maps" testID="c" />);
    expect(screen.getByRole("link", { name: /Atlas/ })).toBeTruthy();
    expect(screen.getByText("Atlas").props.accessibilityRole).toBe("header");
    for (const id of ["c-initial", "c-arrow"]) expect(screen.getByTestId(id, { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
    expect(screen.getByText("Maps").type).toBe("Text");
  });

  it("opens the URL after onPress and accepts headingLevel", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    const onPress = jest.fn();
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" headingLevel={2} onPress={onPress} />);
    await fireEvent.press(screen.getByRole("link"));
    expect(onPress).toHaveBeenCalledTimes(1);
    expect(spy).toHaveBeenCalledWith("/a");
  });

  it("hides media from accessibility", async () => {
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" media={<Text>Art</Text>} testID="c" />);
    expect(screen.getByTestId("c-media", { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
  });

  it("includes visible text in the name by default", async () => {
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" description="Maps" tag={{ label: "New" }} />);
    expect(screen.getByRole("link").props.accessibilityLabel).toBeUndefined();
    expect(screen.getByRole("link", { name: /New.*Atlas.*Maps/ })).toBeTruthy();
  });

  it("recolours the initial and underlines the title while the card is pressed (group-pressed)", async () => {
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" testID="c" />);
    const initial = () => StyleSheet.flatten(screen.getByText("A", { includeHiddenElements: true }).props.style).color;
    const title = () => StyleSheet.flatten(screen.getByText("Atlas").props.style);
    expect(initial()).toBe(color.mutedText);
    expect(title().textDecorationLine).toBeUndefined();
    await fireEvent(screen.getByRole("link"), "pressIn");
    expect(initial()).toBe(color.ink);
    expect(title().textDecorationLine).toBe("underline");
    await fireEvent(screen.getByRole("link"), "pressOut");
    expect(initial()).toBe(color.mutedText);
  });

  it("renders a Swiss tag", async () => {
    await render(<ProjectCardSwiss href="/a" initial="A" title="Atlas" tag={{ label: "New" }} testID="c" />);
    expect(flat("c-tag").borderColor).toBe(color.ink);
  });
});
