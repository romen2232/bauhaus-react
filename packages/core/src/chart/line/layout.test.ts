import { describe, expect, it } from "vitest";
import { assertFinite } from "../assert-finite.ts";
import type { ChartSeries } from "../types.ts";
import { MAX_SERIES, lineLayout, lineSeries } from "./layout.ts";
import { lineMarksPlayful } from "./recipe-playful.ts";
import { lineMarksSoft } from "./recipe-soft.ts";
import { lineMarksSwiss } from "./recipe-swiss.ts";

const size = { width: 480, height: 240 };
const pts = (...v: number[]) => v.map((value, i) => ({ label: ["Jan", "Feb", "Mar", "Apr"][i]!, value }));
const one: ChartSeries[] = [{ id: "data", label: "Value", data: pts(1, 5, 3) }];
const three: ChartSeries[] = [
  { id: "a", label: "A", data: pts(1, 5, 3) },
  { id: "b", label: "B", data: [{ label: "Jan", value: 2 }, { label: "Mar", value: 6 }] },
  { id: "c", label: "C", data: pts(4, 1, 2) },
];

describe("lineSeries", () => {
  it("wraps data as one series called Value", () => {
    expect(lineSeries({ data: pts(1, 2) })).toEqual([{ id: "data", label: "Value", data: pts(1, 2) }]);
  });
  it("keeps at most three series", () => {
    const four = [...three, { id: "d", label: "D", data: pts(1, 2) }];
    expect(lineSeries({ series: four })).toHaveLength(MAX_SERIES);
  });
});

describe("lineLayout", () => {
  it("draws one line per series with at least two points, and a point per value", () => {
    const l = lineLayout({ ...size, series: three });
    expect(l.lines.map((x) => x.seriesIndex)).toEqual([0, 1, 2]);
    expect(l.points.filter((p) => p.seriesIndex === 1)).toHaveLength(2);
    expect(l.lines.every((x) => x.d.startsWith("M"))).toBe(true);
  });

  it("builds the table with a column per series and an em dash for a missing point", () => {
    expect(lineLayout({ ...size, series: three }).table).toEqual({
      headers: ["Label", "A", "B", "C"],
      rows: [["Jan", "1", "2", "4"], ["Feb", "5", "—", "1"], ["Mar", "3", "6", "2"]],
    });
  });

  it("highlights only the first series' point and prints its value", () => {
    const l = lineLayout({ ...size, series: three, highlight: "Feb" });
    expect(l.points.filter((p) => p.isHighlighted).map((p) => p.seriesIndex)).toEqual([0]);
    expect(l.valueLabels.map((v) => v.text)).toEqual(["5"]);
  });

  it("prints every point's value with showValues", () => {
    expect(lineLayout({ ...size, series: three, showValues: true }).valueLabels).toHaveLength(8);
  });

  it("lists all series' values in a tooltip, or just one value for a single series", () => {
    expect(lineLayout({ ...size, series: three }).hits[0]!.tooltip.text).toBe("Jan: A 1, B 2, C 4");
    expect(lineLayout({ ...size, series: one }).hits[1]!.tooltip.text).toBe("Feb: 5");
  });

  describe.each([
    ["empty", [{ id: "data", label: "Value", data: [] }]],
    ["no series", []],
    ["single point", [{ id: "data", label: "Value", data: pts(4) }]],
    ["all equal", [{ id: "data", label: "Value", data: pts(2, 2, 2) }]],
    ["negative", [{ id: "data", label: "Value", data: pts(-4, -1, -9) }]],
    ["NaN and Infinity", [{ id: "data", label: "Value", data: pts(Number.NaN, 3, Number.POSITIVE_INFINITY) }]],
    ["disjoint labels", [{ id: "a", label: "A", data: [{ label: "x", value: 1 }, { label: "y", value: 2 }] }, { id: "b", label: "B", data: [{ label: "p", value: 3 }, { label: "q", value: 4 }] }]],
  ] as [string, ChartSeries[]][])("degenerate data: %s", (_name, series) => {
    it.each([{ width: 480, height: 240 }, { width: 0, height: 0 }, { width: 10, height: 30 }])("is finite at $width x $height", (s) => {
      assertFinite(lineLayout({ ...s, series, showValues: true, highlight: "Jan" }));
    });
  });

  it("draws no line for a single point", () => {
    expect(lineLayout({ ...size, series: [{ id: "data", label: "Value", data: pts(4) }] }).lines).toEqual([]);
  });

  it("skips non-finite values: no point, an em dash in the table", () => {
    const l = lineLayout({ ...size, series: [{ id: "data", label: "Value", data: pts(Number.NaN, 3, 4) }] });
    expect(l.points).toHaveLength(2);
    expect(l.table.rows[0]).toEqual(["Jan", "—"]);
  });
});

describe("line marks", () => {
  it("Playful draws a coloured line over a 7px ink casing, with outlined points", () => {
    const m = lineMarksPlayful(["blue"]);
    expect(m.line(0)).toEqual({ stroke: "blue", strokeWidth: 3 });
    expect(m.casing).toEqual({ stroke: "ink", strokeWidth: 7 });
    expect(m.point(1, false)).toEqual({ fill: "blue", stroke: "ink", strokeWidth: 2 });
    expect(lineMarksPlayful().line(1).stroke).toBe("blue");
  });

  it("Playful also tells series apart by dash (solid, dashed, dotted) and keeps the casing solid", () => {
    const m = lineMarksPlayful();
    expect([0, 1, 2, 3].map((i) => m.line(i).dash)).toEqual([undefined, "6 4", "1 4", undefined]);
    expect(m.casing).not.toHaveProperty("dash");
    expect(m.point(0, true)).toEqual({ fill: "paper", stroke: "ink", strokeWidth: 2 });
  });

  it("Soft tells series apart by dash, not colour, and has no casing", () => {
    const m = lineMarksSoft();
    expect([0, 1, 2, 3].map((i) => m.line(i).dash)).toEqual([undefined, "6 4", "1 4", undefined]);
    expect(m.line(0)).toMatchObject({ stroke: "charcoal", strokeWidth: 2 });
    expect(m.casing).toBeNull();
    expect(m.point(0, true)).toEqual({ fill: "blue" });
    expect(lineMarksSoft("red").point(0, true)).toEqual({ fill: "red" });
    expect(m.point(0, false)).toEqual({ fill: "charcoal" });
  });

  it("Swiss uses ink, charcoal and muted hairlines and one accent point", () => {
    const m = lineMarksSwiss();
    expect([0, 1, 2].map((i) => m.line(i).stroke)).toEqual(["ink", "charcoal", "mutedText"]);
    expect([0, 1, 2].map((i) => m.line(i).strokeWidth)).toEqual([1, 1, 1]);
    expect(m.casing).toBeNull();
    expect(m.point(2, true)).toEqual({ fill: "accent" });
    expect(m.point(1, false)).toEqual({ fill: "charcoal" });
  });
});
