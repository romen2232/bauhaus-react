import { describe, expect, it } from "vitest";
import { assertFinite } from "../assert-finite.ts";
import type { ChartDatum } from "../types.ts";
import { DONUT_MAX_SLICES, donutLayout } from "./layout.ts";
import { donutMarksPlayful } from "./recipe-playful.ts";
import { donutMarksSoft } from "./recipe-soft.ts";
import { donutMarksSwiss } from "./recipe-swiss.ts";

const size = { width: 480, height: 240, maxSlices: 6 };
const four: ChartDatum[] = [{ label: "A", value: 4 }, { label: "B", value: 3 }, { label: "C", value: 2 }, { label: "D", value: 1 }];

describe("donutLayout", () => {
  it("draws one slice per non-empty datum, tooltips included", () => {
    const l = donutLayout({ ...size, data: four });
    expect(l.slices.map((s) => s.index)).toEqual([0, 1, 2, 3]);
    expect(l.slices[1]!.tooltip.text).toBe("B: 3");
    expect(l.track).toBeNull();
  });

  it("lists the slices drawn with a Total footer", () => {
    expect(donutLayout({ ...size, data: four }).table).toEqual({
      headers: ["Label", "Value"],
      rows: [["A", "4"], ["B", "3"], ["C", "2"], ["D", "1"]],
      footer: ["Total", "10"],
    });
  });

  it("groups slices beyond maxSlices into Other", () => {
    const eight = Array.from({ length: 8 }, (_, i) => ({ label: `S${i + 1}`, value: i + 1 }));
    const l = donutLayout({ ...size, data: eight });
    expect(l.table.rows).toHaveLength(6);
    expect(l.table.rows.at(-1)![0]).toBe("Other");
  });

  it("centres the total, or centerLabel, with an optional caption", () => {
    expect(donutLayout({ ...size, data: four }).centre.text).toBe("10");
    expect(donutLayout({ ...size, data: four }).centreCaption).toBeNull();
    const l = donutLayout({ ...size, data: four, centerLabel: "Ten", centerCaption: "total" });
    expect(l.centre.text).toBe("Ten");
    expect(l.centreCaption?.text).toBe("total");
    expect(l.centre.y).toBeLessThan(l.centreCaption!.y);
  });

  it("lists the legend, with values only under showValues", () => {
    expect(donutLayout({ ...size, data: four }).legend[0]).toEqual({ label: "A" });
    expect(donutLayout({ ...size, data: four, showValues: true }).legend[0]).toEqual({ label: "A", value: "4" });
  });

  it("highlights the first matching slice", () => {
    const l = donutLayout({ ...size, data: four, highlight: "C" });
    expect(l.highlightIndex).toBe(2);
    expect(l.slices.filter((s) => s.isHighlighted).map((s) => s.index)).toEqual([2]);
    expect(donutLayout({ ...size, data: four, highlight: "Nope" }).highlightIndex).toBe(-1);
  });

  it("draws a track and no slices when the total is 0", () => {
    const l = donutLayout({ ...size, data: four.map((d) => ({ ...d, value: 0 })) });
    expect(l.track).toMatch(/^M/);
    expect(l.slices).toEqual([]);
    expect(l.centre.text).toBe("0");
  });

  it("splits a single slice into two arcs without NaN", () => {
    const l = donutLayout({ ...size, data: [{ label: "A", value: 5 }] });
    expect(l.slices).toHaveLength(1);
    expect(l.slices[0]!.d.match(/M/g)).toHaveLength(2);
  });

  it("counts negatives and NaN as 0, and prints NaN as an em dash", () => {
    const l = donutLayout({ ...size, data: [{ label: "A", value: -4 }, { label: "B", value: Number.NaN }, { label: "C", value: 2 }] });
    expect(l.slices.map((s) => s.index)).toEqual([2]);
    expect(l.table.rows).toEqual([["A", "0"], ["B", "—"], ["C", "2"]]);
  });

  describe.each([
    ["empty", []],
    ["all zero", four.map((d) => ({ ...d, value: 0 }))],
    ["one slice", [{ label: "A", value: 5 }]],
    ["NaN and Infinity", [{ label: "A", value: Number.NaN }, { label: "B", value: Number.POSITIVE_INFINITY }, { label: "C", value: 1 }]],
  ] as [string, ChartDatum[]][])("degenerate data: %s", (_name, data) => {
    it.each([{ width: 480, height: 240 }, { width: 0, height: 0 }, { width: 10, height: 30 }])("is finite at $width x $height", (s) => {
      assertFinite(donutLayout({ ...s, maxSlices: 6, data, showValues: true, highlight: "A", centerCaption: "x" }));
    });
  });
});

describe("donut marks", () => {
  it("states the slice limit per look", () => {
    expect(DONUT_MAX_SLICES).toEqual({ playful: 6, soft: 6, swiss: 3 });
  });

  it("Playful cycles palette fills outlined in ink; the swatch is the slice", () => {
    const m = donutMarksPlayful(["blue", "navy"]);
    expect(m.slice(0, false, -1)).toEqual({ fill: "blue", stroke: "ink", strokeWidth: 2 });
    expect(m.slice(3, false, -1).fill).toBe("navy");
    expect(m.swatch(0, false, -1)).toEqual(m.slice(0, false, -1));
    expect(m.track).toEqual({ fill: "paper", stroke: "ink", strokeWidth: 2 });
    expect(donutMarksPlayful().slice(2, false, -1).fill).toBe("yellow");
  });

  it("Soft cycles three charcoal tints with paper gaps; one slice takes the tone", () => {
    const m = donutMarksSoft();
    expect([0, 1, 2, 3].map((i) => [m.slice(i, false, -1).fill, m.slice(i, false, -1).fillAlpha])).toEqual([
      ["charcoal", undefined], ["charcoal", 80], ["charcoal", 65], ["charcoal", undefined],
    ]);
    expect(m.slice(1, true, 1)).toEqual({ fill: "blue", stroke: "paper", strokeWidth: 2 });
    expect(donutMarksSoft("neutral").slice(1, true, 1).fill).toBe("charcoal");
    expect(m.track).toEqual({ fill: "charcoal", fillAlpha: 10 });
  });

  describe("Swiss", () => {
    const m = donutMarksSwiss();
    const accents = (n: number, highlightIndex: number) =>
      Array.from({ length: n }, (_, i) => m.slice(i, i === highlightIndex, highlightIndex)).filter((s) => s.fill === "accent").length;

    it.each([[3, -1], [3, 0], [3, 1], [3, 2], [2, 1], [1, 0]])("has at most one accent slice (%i slices, highlight %i)", (n, h) => {
      expect(accents(n, h)).toBeLessThanOrEqual(1);
    });

    it("follows ink, charcoal, accent without a highlight; the highlight takes the accent", () => {
      expect([0, 1, 2].map((i) => m.slice(i, false, -1).fill)).toEqual(["ink", "charcoal", "accent"]);
      expect(m.slice(0, true, 0).fill).toBe("accent");
      expect(m.slice(1, false, 0).fill).toBe("ink");
      expect(m.slice(2, false, 0).fill).toBe("charcoal");
    });

    it("splits slices with 1px white hairlines and draws the accent swatch as an ink-outlined paper square", () => {
      expect(m.slice(0, false, -1)).toMatchObject({ stroke: "paperWhite", strokeWidth: 1 });
      expect(m.swatch(0, true, 0)).toEqual({ fill: "paperWhite", stroke: "ink", strokeWidth: 1 });
      expect(m.swatch(0, false, 1)).toEqual({ fill: "ink" });
      expect(m.track).toEqual({ fill: "rule" });
    });
  });
});
