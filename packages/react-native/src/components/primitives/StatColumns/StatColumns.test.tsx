import { render, screen } from "@testing-library/react-native";
import { StyleSheet, useWindowDimensions } from "react-native";
import { color, text } from "@bauhaus/tokens";
import { StatColumns } from "./StatColumns";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));
const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

const items = [
  { label: "Founded", value: "1919", title: "Weimar", list: ["Gropius", "Itten"] },
  { label: "Moved", value: "1925" },
  { label: "Closed", value: "1933" },
];
const dir = () => StyleSheet.flatten(screen.getByTestId("s-row-0").props.style).flexDirection;

describe("StatColumns", () => {
  it("renders label, BigNumber value, title and sub-list", async () => {
    width(400);
    await render(<StatColumns items={items} testID="s" />);
    for (const t of ["Founded", "1919", "Weimar", "Gropius", "Itten"]) expect(screen.getByText(t)).toBeTruthy();
    expect(StyleSheet.flatten(screen.getByText("1919").props.style).fontSize).toBe(text["7xl"].size);
    expect(StyleSheet.flatten(screen.getByText("Gropius").props.style).color).toBe(color.mutedText);
  });

  it("stacks with horizontal rules below md", async () => {
    width(767);
    await render(<StatColumns items={items} testID="s" />);
    expect(dir()).toBe("column");
    const seps = screen.getAllByTestId("s-separator");
    expect(seps).toHaveLength(2);
    expect(StyleSheet.flatten(seps[0]!.props.style)).toMatchObject({ height: 1, backgroundColor: color.rule });
  });

  it("lays columns with vertical rules from md", async () => {
    width(768);
    await render(<StatColumns items={items} testID="s" />);
    expect(dir()).toBe("row");
    const seps = screen.getAllByTestId("s-separator");
    expect(seps).toHaveLength(2);
    expect(StyleSheet.flatten(seps[0]!.props.style)).toMatchObject({ width: 1, backgroundColor: color.rule });
  });
});
