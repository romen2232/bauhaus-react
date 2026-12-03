import { render, screen } from "@testing-library/react-native";
import { StyleSheet, Text, useWindowDimensions } from "react-native";
import { color, space } from "@bauhaus/tokens";
import { Grid } from "./Grid";

jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));
const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });

const cells = ["a", "b", "c", "d", "e", "f"];
const rows = () => screen.queryAllByTestId(/^g-row-/);

describe("Grid", () => {
  it("Review Focus 5: cols={3} is one column at 767 and three per row at 768", async () => {
    width(767);
    const { unmount } = await render(
      <Grid cols={3} testID="g">{cells.map((c) => <Text key={c}>{c}</Text>)}</Grid>,
    );
    expect(rows()).toHaveLength(6);
    await unmount();
    width(768);
    await render(<Grid cols={3} testID="g">{cells.map((c) => <Text key={c}>{c}</Text>)}</Grid>);
    expect(rows()).toHaveLength(2);
  });

  it("lays arbitrary children in cells and wraps strings in Text", async () => {
    width(768);
    await render(<Grid cols={2} testID="g">one{"two"}</Grid>);
    expect(screen.getByText("one")).toBeTruthy();
  });

  it("uses the gap token between rows", async () => {
    width(768);
    await render(<Grid cols={2} gap="lg" testID="g">{cells.map((c) => <Text key={c}>{c}</Text>)}</Grid>);
    expect(StyleSheet.flatten(screen.getByTestId("g").props.style).gap).toBe(space(10));
  });

  it("ruled draws 1px separators and forces a 1px gap", async () => {
    width(768);
    await render(<Grid cols={3} ruled testID="g">{cells.map((c) => <Text key={c}>{c}</Text>)}</Grid>);
    const root = StyleSheet.flatten(screen.getByTestId("g").props.style);
    expect(root).toMatchObject({ borderWidth: 1, borderColor: color.rule, gap: 0 });
    const seps = screen.getAllByTestId("g-separator");
    expect(seps.length).toBe(1 + 2 * 2);
    expect(StyleSheet.flatten(seps[0]!.props.style).backgroundColor).toBe(color.rule);
  });
});
