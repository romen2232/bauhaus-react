import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text, useWindowDimensions } from "react-native";
import { ArrowLink } from "./ArrowLink";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));

const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });
const size = () => StyleSheet.flatten(screen.getByRole("link").props.style).fontSize;

describe("ArrowLink", () => {
  beforeEach(() => width(400));

  it("is a link named by its text, with a hidden arrow", async () => {
    await render(<ArrowLink href="/label">Label</ArrowLink>);
    expect(screen.getByRole("link", { name: /Label/ })).toBeTruthy();
    expect(screen.getByText("→", { includeHiddenElements: true }).props).toMatchObject({
      accessibilityElementsHidden: true,
      importantForAccessibility: "no-hide-descendants",
    });
  });

  it("renders the up-right glyph", async () => {
    await render(<ArrowLink href="#" direction="up-right">Label</ArrowLink>);
    expect(screen.getByText("↗", { includeHiddenElements: true })).toBeTruthy();
  });

  it("opens the href on press", async () => {
    const spy = jest.spyOn(Linking, "openURL").mockResolvedValue(undefined);
    await render(<ArrowLink href="/x">Label</ArrowLink>);
    await fireEvent.press(screen.getByRole("link"));
    expect(spy).toHaveBeenCalledWith("/x");
  });

  it("flows inside Text as a nested Text", async () => {
    await render(<Text>Go <ArrowLink href="/x">there</ArrowLink></Text>);
    expect(screen.getByRole("link").type).toBe("Text");
  });

  it("hero size differs between 767 and 768 wide", async () => {
    width(767);
    await render(<ArrowLink href="#" size="hero">Label</ArrowLink>);
    const narrow = size();
    await screen.unmount();
    width(768);
    await render(<ArrowLink href="#" size="hero">Label</ArrowLink>);
    expect(size()).toBeGreaterThan(narrow as number);
  });
});
