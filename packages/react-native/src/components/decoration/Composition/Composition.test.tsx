import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { Text } from "react-native";
import { Composition } from "./Composition";

const HID = { includeHiddenElements: true };

describe("Composition", () => {
  it("places each cell by its rectangle, in order", async () => {
    await render(
      <Composition
        testID="c"
        cols={3}
        rows={2}
        cells={[
          { col: 1, row: 1, node: <Text>A</Text> },
          { col: 2, row: 1, colSpan: 2, node: <Text>B</Text> },
          { col: 1, row: 2, node: <Text>C</Text> },
        ]}
      />,
    );
    expect(StyleSheet.flatten(screen.getByTestId("c-cell-0", HID).props.style)).toMatchObject({ position: "absolute", left: "0%", top: "0%", width: `${100 / 3}%`, height: "50%" });
    expect(StyleSheet.flatten(screen.getByTestId("c-cell-1", HID).props.style)).toMatchObject({ left: `${100 / 3}%`, width: `${200 / 3}%` });
    expect(StyleSheet.flatten(screen.getByTestId("c-cell-2", HID).props.style)).toMatchObject({ top: "50%", left: "0%" });
    expect(screen.getAllByText(/^[ABC]$/, HID).map((n) => n.props.children)).toEqual(["A", "B", "C"]);
  });

  it("is hidden from accessibility and fills its parent", async () => {
    await render(<Composition testID="c" cols={2} rows={2} cells={[]} />);
    expect(screen.getByTestId("c", HID).props.accessibilityElementsHidden).toBe(true);
    expect(StyleSheet.flatten(screen.getByTestId("c", HID).props.style)).toMatchObject({ width: "100%", height: "100%" });
  });
});
