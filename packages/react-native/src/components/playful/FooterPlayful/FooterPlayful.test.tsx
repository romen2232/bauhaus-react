import { color } from "@bauhaus/tokens";
import { fireEvent, render, screen } from "@testing-library/react-native";
import { Linking, StyleSheet, Text, useWindowDimensions } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { FooterPlayful } from "./FooterPlayful";

jest.mock("react-native-reanimated", () => ({ useReducedMotion: jest.fn(() => false) }));
jest.mock("react-native/Libraries/Utilities/useWindowDimensions", () => ({ __esModule: true, default: jest.fn() }));

const width = (w: number) =>
  jest.mocked(useWindowDimensions).mockReturnValue({ width: w, height: 800, scale: 1, fontScale: 1 });
const flat = (id: string) => StyleSheet.flatten(screen.getByTestId(id, { includeHiddenElements: true }).props.style);

const cols = (n: number) => Array.from({ length: n }, (_, i) => `Col ${i + 1}`);

describe("FooterPlayful", () => {
  beforeEach(() => width(1024));

  it("renders with no columns (Review Focus 3)", async () => {
    await render(<FooterPlayful columns={[]} testID="f" />);
    expect(screen.getByTestId("f")).toBeTruthy();
    expect(screen.queryByTestId("f-column-0")).toBeNull();
  });

  it("renders every column when there are more than six, at width 1024 (Review Focus 3)", async () => {
    await render(<FooterPlayful columns={cols(8)} />);
    for (const t of cols(8)) expect(screen.getByText(t).type).toBe("Text");
  });

  it("renders every column stacked below md", async () => {
    width(767);
    await render(<FooterPlayful columns={cols(3)} testID="f" />);
    for (const t of cols(3)) expect(screen.getByText(t)).toBeTruthy();
    expect(flat("f-row-0").flexDirection).toBe("column");
    expect(screen.queryByTestId("f-row-1")).toBeNull();
  });

  it("lays rows of footerColumns(n) from md", async () => {
    await render(<FooterPlayful columns={cols(8)} testID="f" />);
    expect(flat("f-row-0").flexDirection).toBe("row");
    expect(screen.getByTestId("f-row-1")).toBeTruthy();
    expect(screen.queryByTestId("f-row-2")).toBeNull();
  });

  it("renders the bottom text in the footer colour", async () => {
    await render(<FooterPlayful columns={cols(1)} bottom="Fine print" />);
    expect(screen.getByText("Fine print").type).toBe("Text");
    expect(StyleSheet.flatten(screen.getByText("Fine print").props.style).color).toBeDefined();
  });

  it("draws 2px ink rule separators between cells and rows", async () => {
    await render(<FooterPlayful columns={cols(3)} testID="f" />);
    expect(screen.getAllByTestId("f-separator")).toHaveLength(2);
    expect(StyleSheet.flatten(screen.getAllByTestId("f-separator")[0]!.props.style)).toMatchObject({ width: 2, backgroundColor: color.ink });
    await screen.unmount();
    width(767);
    await render(<FooterPlayful columns={cols(3)} testID="f" />);
    expect(screen.getAllByTestId("f-separator")).toHaveLength(2);
    expect(StyleSheet.flatten(screen.getAllByTestId("f-separator")[0]!.props.style)).toMatchObject({ height: 2, backgroundColor: color.ink });
  });
});
