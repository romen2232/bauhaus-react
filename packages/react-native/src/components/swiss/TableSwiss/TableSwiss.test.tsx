import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TableSwiss } from "./TableSwiss";

type R = { id: string; n: number };
const props = { "aria-label": "Nums", columns: [{ id: "n" as const, label: "N", align: "end" as const }], rows: [{ id: "1", n: 7 }], getRowId: (r: R) => r.id, testID: "t" };

it("draws a 1px ink rule under the header and tabular right-aligned numbers", async () => {
  await render(<TableSwiss {...props} />);
  expect(StyleSheet.flatten(screen.getByTestId("t-col-n").props.style)).toMatchObject({ borderBottomWidth: 1, borderColor: color.ink });
  const cell = StyleSheet.flatten(screen.getByText("7").props.style);
  expect(cell.textAlign).toBe("right");
  expect(cell.fontVariant).toEqual(["tabular-nums"]);
});
