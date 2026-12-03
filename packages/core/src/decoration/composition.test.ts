import { describe, expect, it } from "vitest";
import { compositionRect } from "./composition.ts";
import { RIBBON_DEG, RIBBON_REPEAT, SKEW_DEG, SKEW_SHADOW_OFFSET, STAMP_PATH, STAMP_SIZE, ribbonText, stampText } from "./text.ts";

const node = null;
const pct = (s: string) => Number.parseFloat(s);

describe("ribbonText", () => {
  it("repeats the text eight times joined by an em dash", () => {
    expect(RIBBON_REPEAT).toBe(8);
    expect(ribbonText("Go")).toBe(Array(8).fill("Go").join(" — "));
    expect(ribbonText("Go").match(/Go/g)).toHaveLength(8);
  });
});

describe("decoration constants", () => {
  it("maps each ribbon angle to its degrees", () => {
    expect(RIBBON_DEG).toEqual({ [-12]: -12, [-6]: -6, 6: 6, 12: 12 });
  });
  it("describes the stamp ring and text", () => {
    expect(STAMP_PATH).toBe("M 50,50 m -38,0 a 38,38 0 1,1 76,0 a 38,38 0 1,1 -76,0");
    expect(stampText("Since 2019")).toBe("Since 2019 · ");
    expect(STAMP_SIZE).toBe(128);
  });
  it("skews the bar 12 degrees back and offsets its shadow 8 px", () => {
    expect(SKEW_DEG).toBe(-12);
    expect(SKEW_SHADOW_OFFSET).toBe(8);
  });
});

describe("compositionRect", () => {
  it("places a spanning cell as percentages of the grid", () => {
    const r = compositionRect({ col: 2, row: 1, colSpan: 2, node }, 3, 2);
    expect(r).toEqual({ left: `${100 / 3}%`, top: "0%", width: `${200 / 3}%`, height: "50%" });
  });

  it("defaults the spans to 1", () => {
    expect(compositionRect({ col: 1, row: 2, node }, 4, 2)).toEqual({ left: "0%", top: "50%", width: "25%", height: "50%" });
  });

  it("clips a span past the last column or row to the grid", () => {
    const r = compositionRect({ col: 3, row: 2, colSpan: 3, rowSpan: 4, node }, 3, 2);
    expect(pct(r.left) + pct(r.width)).toBeCloseTo(100, 6);
    expect(pct(r.top) + pct(r.height)).toBeCloseTo(100, 6);
  });

  it("gives a cell wholly outside the grid no area", () => {
    const r = compositionRect({ col: 6, row: 1, node }, 3, 2);
    expect(pct(r.width)).toBe(0);
    expect(pct(r.left)).toBeLessThanOrEqual(100);
  });
});
