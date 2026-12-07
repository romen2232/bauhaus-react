import { describe, expect, it } from "vitest";
import { assertFinite } from "../assert-finite.ts";
import { BAR_LOOK } from "./looks.ts";
import { barLayout } from "./layout.ts";
import { barMarkPlayful, hasHighlightLabel } from "./recipe-playful.ts";
import { barMarkSoft } from "./recipe-soft.ts";
import { barMarkSwiss } from "./recipe-swiss.ts";

const base = { width: 480, height: 240 };
const five = [
  { label: "Jan", value: 4 },
  { label: "Feb", value: 9 },
  { label: "Mar", value: -3 },
  { label: "Apr", value: 7 },
  { label: "May", value: 2 },
];

describe("barLayout", () => {
  it("draws one bar per datum and a hit area for each", () => {
    const l = barLayout({ ...base, data: five });
    expect(l.bars).toHaveLength(5);
    expect(l.hits).toHaveLength(5);
    expect(l.hits[1]!.tooltip.text).toBe("Feb: 9");
  });

  it("hangs a negative bar below the baseline", () => {
    const l = barLayout({ ...base, data: five });
    expect(l.bars[2]!.y).toBe(l.baseline.y1);
    expect(l.bars[0]!.y + l.bars[0]!.height).toBeCloseTo(l.baseline.y1, 1);
  });

  it("highlights the first match and prints only its value", () => {
    const l = barLayout({ ...base, data: five, highlight: "Feb" });
    expect(l.bars.map((b) => b.isHighlighted)).toEqual([false, true, false, false, false]);
    expect(l.valueLabels.map((v) => v.text)).toEqual(["9"]);
  });

  it("prints every value with showValues and formats with formatValue", () => {
    const l = barLayout({ ...base, data: five, showValues: true, formatValue: (n) => `${n}!` });
    expect(l.valueLabels.map((v) => v.text)).toEqual(["4!", "9!", "-3!", "7!", "2!"]);
  });

  it("leaves nothing highlighted for an unknown highlight", () => {
    const l = barLayout({ ...base, data: five, highlight: "Nope" });
    expect(l.bars.some((b) => b.isHighlighted)).toBe(false);
  });

  it("lists the table as Label / Value", () => {
    expect(barLayout({ ...base, data: five }).table).toEqual({
      headers: ["Label", "Value"],
      rows: [["Jan", "4"], ["Feb", "9"], ["Mar", "-3"], ["Apr", "7"], ["May", "2"]],
    });
  });

  describe.each([
    ["empty", []],
    ["all zero", [{ label: "a", value: 0 }, { label: "b", value: 0 }]],
    ["one point", [{ label: "a", value: 5 }]],
    ["negatives only", [{ label: "a", value: -5 }, { label: "b", value: -1 }]],
    ["NaN and Infinity", [{ label: "a", value: Number.NaN }, { label: "b", value: Number.POSITIVE_INFINITY }, { label: "c", value: 3 }]],
  ])("degenerate data: %s", (_name, data) => {
    it.each([{ width: 480, height: 240 }, { width: 0, height: 0 }, { width: 10, height: 30 }])("is finite at $width x $height", (size) => {
      assertFinite(barLayout({ ...size, data, showValues: true, highlight: "a" }));
    });
  });

  it("prints an em dash for a NaN value and draws a zero-height bar", () => {
    const l = barLayout({ ...base, data: [{ label: "a", value: Number.NaN }, { label: "b", value: 3 }], showValues: true });
    expect(l.table.rows[0]).toEqual(["a", "—"]);
    expect(l.bars[0]!.height).toBe(0);
  });
});

describe("bar marks", () => {
  it("Playful draws every bar red by default and cycles custom tones, outlined in ink", () => {
    const mark = barMarkPlayful(["blue"]);
    expect(mark(0, false)).toEqual({ fill: "blue", stroke: "ink", strokeWidth: 2 });
    expect(mark(3, true)).toEqual({ fill: "blue", stroke: "ink", strokeWidth: 2 });
    expect([0, 1, 2].map((i) => barMarkPlayful()(i, false).fill)).toEqual(["red", "red", "red"]);
    expect([0, 1, 2].map((i) => barMarkPlayful([])(i, false).fill)).toEqual(["red", "red", "red"]);
    expect([0, 1, 2].map((i) => barMarkPlayful(["navy", "pink"])(i, false).fill)).toEqual(["navy", "pink", "navy"]);
  });

  it("Playful turns the other bars paper while one is highlighted, keeping its own tone", () => {
    const mark = barMarkPlayful(["navy", "pink"], true);
    expect(mark(1, true)).toEqual({ fill: "pink", stroke: "ink", strokeWidth: 2 });
    expect(mark(0, false).fill).toBe("paper");
    expect(hasHighlightLabel([{ label: "A" }, { label: "B" }], "B")).toBe(true);
    expect(hasHighlightLabel([{ label: "A" }], "Nope")).toBe(false);
    expect(hasHighlightLabel([{ label: "A" }], undefined)).toBe(false);
  });

  it("Soft is charcoal with one tone bar", () => {
    expect(barMarkSoft()(0, false)).toEqual({ fill: "charcoal" });
    expect(barMarkSoft()(0, true)).toEqual({ fill: "blue" });
    expect(barMarkSoft("neutral")(0, true)).toEqual({ fill: "charcoal" });
    expect(barMarkSoft("red")(0, true)).toEqual({ fill: "red" });
  });

  it("Swiss is ink with at most one accent bar", () => {
    expect(barMarkSwiss()(0, false)).toEqual({ fill: "ink" });
    expect(barMarkSwiss()(0, true)).toEqual({ fill: "accent" });
    const l = barLayout({ ...base, data: five, highlight: "Feb" });
    const accents = l.bars.filter((b) => barMarkSwiss()(b.index, b.isHighlighted).fill === "accent");
    expect(accents.length).toBeLessThanOrEqual(1);
  });

  it("states each look's gridlines and radius", () => {
    expect(BAR_LOOK).toEqual({ playful: { gridlines: false, barRadius: 0 }, soft: { gridlines: false, barRadius: 6 }, swiss: { gridlines: true, barRadius: 0 } });
  });
});
