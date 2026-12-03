import { color } from "@bauhaus/tokens";
import { render, screen } from "@testing-library/react-native";
import { StyleSheet } from "react-native";
import { TableSoft } from "./TableSoft";

type R = { id: string; name: string };
const rows: R[] = [{ id: "1", name: "Ada" }, { id: "2", name: "Bo" }, { id: "3", name: "Cy" }];
const props = { "aria-label": "People", columns: [{ id: "name" as const, label: "Name" }], rows, getRowId: (r: R) => r.id, testID: "t" };

it("lightens odd rows to paper at 50 percent and leaves even rows plain", async () => {
  await render(<TableSoft {...props} />);
  const bg = (i: number) => StyleSheet.flatten(screen.getByTestId(`t-row-${i}`).props.style).backgroundColor;
  const hex = color.paper.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16));
  expect(bg(0)).toBe(`rgba(${r},${g},${b},0.5)`);
  expect(bg(1)).toBeUndefined();
  expect(bg(2)).toBe(`rgba(${r},${g},${b},0.5)`);
});
