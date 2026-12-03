import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text, useWindowDimensions } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { BottomNavSoft } from "./BottomNavSoft";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));
jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));

const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });
const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

const items = [
  { href: "/", label: "Home", icon: "H" },
  { href: "/s", label: "Search", icon: "S", current: true },
  { href: "/p", label: "Profile", icon: "P" },
];

describe("BottomNavSoft", () => {
  it("names the nav and exposes selected only on the current link (Review Focus 4)", async () => {
    await render(<BottomNavSoft label="Main" items={items} showLabels testID="n" />);
    expect(screen.getByTestId("n").props.accessibilityLabel).toBe("Main");
    expect(screen.queryByRole("tablist")).toBeNull();
    const links = screen.getAllByRole("link");
    expect(links.map((l) => l.props.accessibilityState?.selected)).toEqual([false, true, false]);
  });

  it("hides the labels but keeps each link's name (Review Focus 4)", async () => {
    await render(<BottomNavSoft label="Main" items={items} />);
    for (const l of ["Home", "Search", "Profile"]) {
      expect(screen.queryByText(l, { includeHiddenElements: true })).toBeNull();
      expect(screen.getByRole("link", { name: l })).toBeTruthy();
    }
  });

  it("shows the labels as Text with showLabels, and hides the icons", async () => {
    await render(<BottomNavSoft label="Main" items={items} showLabels testID="n" />);
    expect(screen.getByText("Home").type).toBe("Text");
    expect(screen.getByRole("link", { name: "Home" })).toBeTruthy();
    expect(screen.getByTestId("n-icon-0", { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
    expect(screen.getByText("H", { includeHiddenElements: true }).type).toBe("Text");
  });

  it("opens the href on press", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<BottomNavSoft label="Main" items={items} />);
    await fireEvent.press(screen.getByRole("link", { name: "Profile" }));
    expect(spy).toHaveBeenCalledWith("/p");
  });

  it("draws the yellow dot as a view on the current link only", async () => {
    await render(<BottomNavSoft label="Main" items={items} testID="n" />);
    expect(screen.getAllByTestId(/^n-dot/, { includeHiddenElements: true })).toHaveLength(1);
    expect(screen.getByTestId("n-dot-1", { includeHiddenElements: true }).props).toMatchObject(HIDDEN);
    expect(StyleSheet.flatten(screen.getByTestId("n-dot-1", { includeHiddenElements: true }).props.children.props.style).backgroundColor).toBe(color.yellow);
  });

  it("paints the current label paper and the others muted", async () => {
    await render(<BottomNavSoft label="Main" items={items} showLabels />);
    expect(StyleSheet.flatten(screen.getByText("Search").props.style).color).toBe(color.paper);
    expect(StyleSheet.flatten(screen.getByText("Home").props.style).color).toBe(color.muted);
  });
});
