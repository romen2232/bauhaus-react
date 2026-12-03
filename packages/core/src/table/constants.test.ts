import { expect, it } from "vitest";
import { cellText, rowHeaderId } from "./constants.ts";

it("the row header is the explicit column, else the first", () => {
  expect(rowHeaderId([{ id: "a", label: "A" }, { id: "b", label: "B", isRowHeader: true }])).toBe("b");
  expect(rowHeaderId([{ id: "a", label: "A" }, { id: "b", label: "B" }])).toBe("a");
  expect(rowHeaderId([])).toBeUndefined();
});

it("cell text shows missing as empty and a Date as a locale date", () => {
  expect(cellText(null)).toBe("");
  expect(cellText(undefined)).toBe("");
  expect(cellText(7)).toBe("7");
  const d = new Date(2026, 0, 2);
  expect(cellText(d)).toBe(d.toLocaleDateString());
});
