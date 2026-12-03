import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { TableColumn } from "./types.ts";
import { useTableSort } from "./use-table-sort.ts";

type Row = { name: string; age: number | null };
const columns: TableColumn<Row>[] = [
  { id: "name", label: "Name" },
  { id: "age", label: "Age", allowsSorting: true },
];
const rows: Row[] = [
  { name: "Ada", age: 36 },
  { name: "Bo", age: 24 },
  { name: "Cy", age: null },
  { name: "Di", age: 41 },
];
const names = (r: Row[]) => r.map((x) => x.name);

describe("useTableSort", () => {
  it("keeps the input order until a sort is requested", () => {
    const { result } = renderHook(() => useTableSort({ columns, rows }));
    expect(names(result.current.rows)).toEqual(["Ada", "Bo", "Cy", "Di"]);
    expect(result.current.descriptor).toBeUndefined();
  });
  it("uncontrolled: toggle sorts ascending, then descending, missing values last in both", () => {
    const { result } = renderHook(() => useTableSort({ columns, rows }));
    act(() => result.current.toggle("age"));
    expect(names(result.current.rows)).toEqual(["Bo", "Ada", "Di", "Cy"]);
    act(() => result.current.toggle("age"));
    expect(names(result.current.rows)).toEqual(["Di", "Ada", "Bo", "Cy"]);
    expect(result.current.descriptor).toEqual({ column: "age", direction: "descending" });
  });
  it("controlled: rows keep the consumer's order and the change is reported", () => {
    const onSortChange = vi.fn();
    const { result } = renderHook(() => useTableSort({ columns, rows, sortDescriptor: { column: "name", direction: "ascending" }, onSortChange }));
    act(() => result.current.toggle("age"));
    expect(names(result.current.rows)).toEqual(["Ada", "Bo", "Cy", "Di"]);
    expect(onSortChange).toHaveBeenCalledWith({ column: "age", direction: "ascending" });
  });
  it("an unknown column keeps the input order (Review Focus 5)", () => {
    const { result } = renderHook(() => useTableSort({ columns, rows, defaultSortDescriptor: { column: "ghost", direction: "ascending" } }));
    expect(names(result.current.rows)).toEqual(["Ada", "Bo", "Cy", "Di"]);
    expect(result.current.descriptor).toBeUndefined();
  });
  it("no rows and no columns do not throw (Review Focus 5)", () => {
    const { result } = renderHook(() => useTableSort({ columns: [], rows: [] as Row[] }));
    expect(result.current.rows).toEqual([]);
  });
});
