import { describe, expect, it } from "vitest";
import { assertFinite } from "../assert-finite.ts";
import { SPARKLINE_DEFAULT_HEIGHT, sparklineLayout } from "./layout.ts";
import { sparklineMarksPlayful } from "./recipe-playful.ts";
import { sparklineMarksSoft } from "./recipe-soft.ts";
import { sparklineMarksSwiss } from "./recipe-swiss.ts";

const six = [3, 5, 2, 8, 6, 9].map((value, i) => ({ label: `P${i + 1}`, value }));
const size = { width: 200, height: 32 };

describe("sparklineLayout", () => {
  it("draws a path through every point, with the dot on the last", () => {
    const l = sparklineLayout({ ...size, data: six });
    expect(l.d).toMatch(/^M4,/);
    expect(l.d!.match(/L/g)).toHaveLength(5);
    expect(l.dot).toEqual({ cx: 196, cy: 4 });
  });

  it("puts the dot on the highlighted point, or the last for an unknown label", () => {
    const first = sparklineLayout({ ...size, data: six, highlight: "P1" }).dot!;
    expect(first.cx).toBe(4);
    expect(sparklineLayout({ ...size, data: six, highlight: "Nope" }).dot).toEqual(sparklineLayout({ ...size, data: six }).dot);
  });

  it("returns nothing to draw for empty data", () => {
    const l = sparklineLayout({ ...size, data: [] });
    expect(l).toMatchObject({ d: null, dot: null, table: { rows: [] } });
  });

  it("draws only a centred dot for one point", () => {
    const l = sparklineLayout({ ...size, data: [six[0]!] });
    expect(l.d).toBeNull();
    expect(l.dot).toEqual({ cx: 100, cy: 16 });
  });

  it("sits flat data on the vertical middle", () => {
    const l = sparklineLayout({ ...size, data: six.map((d) => ({ ...d, value: 4 })) });
    expect(l.dot!.cy).toBe(16);
    expect(l.d).toBe("M4,16L42.4,16L80.8,16L119.2,16L157.6,16L196,16");
  });

  it("skips non-finite points and prints them as em dashes", () => {
    const l = sparklineLayout({ ...size, data: [{ label: "a", value: Number.NaN }, { label: "b", value: 2 }, { label: "c", value: 4 }] });
    expect(l.table.rows[0]).toEqual(["a", "—"]);
    expect(l.d!.match(/L/g)).toHaveLength(1);
  });

  it("formats table values with formatValue", () => {
    expect(sparklineLayout({ ...size, data: six, formatValue: (n) => `${n}u` }).table.rows[0]).toEqual(["P1", "3u"]);
  });

  it("defaults to a 32 px height", () => {
    expect(SPARKLINE_DEFAULT_HEIGHT).toBe(32);
  });

  describe.each([
    ["empty", []],
    ["one point", [{ label: "a", value: 1 }]],
    ["flat", [{ label: "a", value: 1 }, { label: "b", value: 1 }]],
    ["NaN and Infinity", [{ label: "a", value: Number.NaN }, { label: "b", value: Number.POSITIVE_INFINITY }, { label: "c", value: 3 }]],
    ["all NaN", [{ label: "a", value: Number.NaN }]],
  ])("degenerate data: %s", (_name, data) => {
    it.each([{ width: 200, height: 32 }, { width: 0, height: 0 }, { width: 5, height: 5 }])("is finite at $width x $height", (s) => {
      assertFinite(sparklineLayout({ ...s, data, highlight: "a" }));
    });
  });
});

describe("sparkline marks", () => {
  it("Playful: ink line, dot in a palette colour outlined in ink", () => {
    expect(sparklineMarksPlayful().line).toEqual({ stroke: "ink", strokeWidth: 2 });
    expect(sparklineMarksPlayful().dot(true)).toEqual({ fill: "red", stroke: "ink", strokeWidth: 2 });
    expect(sparklineMarksPlayful("blue").dot(true).fill).toBe("blue");
    expect(sparklineMarksPlayful().casing).toBeNull();
  });
  it("Soft: charcoal line, dot in a tone", () => {
    expect(sparklineMarksSoft().line).toEqual({ stroke: "charcoal", strokeWidth: 2 });
    expect(sparklineMarksSoft().dot(true)).toEqual({ fill: "blue" });
    expect(sparklineMarksSoft("neutral").dot(true)).toEqual({ fill: "charcoal" });
  });
  it("Swiss: 1px ink line, one accent dot", () => {
    expect(sparklineMarksSwiss().line).toEqual({ stroke: "ink", strokeWidth: 1 });
    expect(sparklineMarksSwiss().dot(true)).toEqual({ fill: "accent" });
  });
});
