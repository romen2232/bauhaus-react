import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text, useWindowDimensions } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { TopBarPlayful } from "./TopBarPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));
jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));

const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });
const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

describe("TopBarPlayful", () => {
  beforeEach(() => width(1024));

  it("renders the brand as Text in the bar colour, and the action", async () => {
    await render(<TopBarPlayful brand="Brand" action={<Text>Menu</Text>} testID="t" />);
    expect(screen.getByText("Brand").type).toBe("Text");
    expect(StyleSheet.flatten(screen.getByText("Brand").props.style).color).toBe(color.ink);
    expect(screen.getByText("Menu")).toBeTruthy();
  });

  it("shows meta only from the md width (767 absent, 768 present)", async () => {
    width(767);
    await render(<TopBarPlayful brand="Brand" meta={["One", "Two"]} />);
    expect(screen.queryByText("One")).toBeNull();
    expect(screen.queryByText("Two")).toBeNull();
    width(768);
    await screen.rerender(<TopBarPlayful brand="Brand" meta={["One", "Two"]} />);
    expect(screen.getByText("One").type).toBe("Text");
    expect(screen.getByText("Two")).toBeTruthy();
  });

  it("draws a 2px ink divider before every cell but the first", async () => {
    await render(<TopBarPlayful brand="Brand" meta={["One"]} action={<Text>Menu</Text>} testID="t" />);
    expect(flat("t-brand").borderLeftWidth).toBeUndefined();
    expect(flat("t-meta-0")).toMatchObject({ borderLeftWidth: 2, borderLeftColor: color.ink });
    expect(flat("t-action")).toMatchObject({ borderLeftWidth: 2, borderLeftColor: color.ink });
  });

  it("pushes the action to the end", async () => {
    await render(<TopBarPlayful brand="Brand" action={<Text>Menu</Text>} testID="t" />);
    expect(flat("t-action").marginLeft).toBe("auto");
  });
});
