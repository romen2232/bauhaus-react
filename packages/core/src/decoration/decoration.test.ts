import { animate } from "@bauhaus/tokens";
import { describe, expect, it } from "vitest";
import { GRAIN, grainDots } from "./grain.ts";
import { DECORATION_MOTION } from "./motion.ts";
import { PATTERN_TILES } from "./pattern-tiles.ts";
import { ROTATE_DEG, SHAPE_PATHS } from "./shape-paths.ts";

const numbers = (d: string) => d.match(/-?\d+(\.\d+)?/g)!.map(Number);

describe("SHAPE_PATHS", () => {
  it.each(Object.entries(SHAPE_PATHS))("%s is a closed path of finite numbers inside 0..100", (_kind, d) => {
    expect(d).toMatch(/^M/);
    expect(d).toMatch(/Z$/);
    for (const n of numbers(d)) {
      expect(Number.isFinite(n)).toBe(true);
    }
    const coords = d.replace(/A[^A-Z]*/g, "").match(/-?\d+(\.\d+)?/g)!.map(Number);
    for (const n of coords) expect(n).toBeGreaterThanOrEqual(0);
    for (const n of coords) expect(n).toBeLessThanOrEqual(100);
  });

  it("covers every kind", () => {
    expect(Object.keys(SHAPE_PATHS).sort()).toEqual(["bar", "circle", "half", "quarter", "square", "triangle"]);
  });

  it("draws the circle and the triangle the way the web masks do", () => {
    expect(SHAPE_PATHS.circle).toBe("M0 50 A50 50 0 1 1 100 50 A50 50 0 1 1 0 50 Z");
    expect(SHAPE_PATHS.triangle).toBe("M50 0 L100 100 L0 100 Z");
  });
});

describe("ROTATE_DEG", () => {
  it("turns 270 into -90, as web does", () => {
    expect(ROTATE_DEG).toEqual({ 0: 0, 90: 90, 180: 180, 270: -90 });
  });
});

describe("PATTERN_TILES", () => {
  it("lists every non-grain kind with its tile size", () => {
    expect(Object.fromEntries(Object.entries(PATTERN_TILES).map(([k, t]) => [k, t.size]))).toEqual({
      "hatch-vertical": 12,
      "hatch-horizontal": 12,
      checker: 24,
      "grid-paper": 24,
      halftone: 10,
    });
  });

  it("keeps every mark inside its tile", () => {
    for (const tile of Object.values(PATTERN_TILES)) {
      for (const m of tile.draw) {
        if (m.kind === "rect") {
          expect(m.x + (m.w ?? 0)).toBeLessThanOrEqual(tile.size);
          expect(m.y + (m.h ?? 0)).toBeLessThanOrEqual(tile.size);
        } else {
          expect(m.x + (m.r ?? 0)).toBeLessThanOrEqual(tile.size);
          expect(m.y + (m.r ?? 0)).toBeLessThanOrEqual(tile.size);
        }
      }
    }
  });

  it("draws the checker as the two quadrants the conic gradient colours", () => {
    expect(PATTERN_TILES.checker.draw).toEqual([
      { kind: "rect", x: 12, y: 0, w: 12, h: 12 },
      { kind: "rect", x: 0, y: 12, w: 12, h: 12 },
    ]);
  });
});

describe("grainDots", () => {
  it("is deterministic", () => {
    expect(grainDots(GRAIN.seed, GRAIN.tile, GRAIN.count)).toEqual(grainDots(GRAIN.seed, GRAIN.tile, GRAIN.count));
  });

  it("differs by seed", () => {
    expect(grainDots(1, 64, 10)).not.toEqual(grainDots(2, 64, 10));
  });

  it("returns the requested count of dots inside the tile", () => {
    const dots = grainDots(GRAIN.seed, GRAIN.tile, GRAIN.count);
    expect(dots).toHaveLength(180);
    for (const d of dots) {
      expect(d.x).toBeGreaterThanOrEqual(0);
      expect(d.x).toBeLessThanOrEqual(64);
      expect(d.y).toBeGreaterThanOrEqual(0);
      expect(d.y).toBeLessThanOrEqual(64);
      expect(d.size).toBeGreaterThan(0);
      expect(d.opacity).toBeGreaterThan(0);
      expect(d.opacity).toBeLessThanOrEqual(1);
    }
  });

  it("pins the grain constants", () => {
    expect(GRAIN).toEqual({ seed: 7, tile: 64, count: 180 });
  });
});

describe("DECORATION_MOTION", () => {
  it("matches the animate tokens", () => {
    expect(animate.spin).toBe(`bh-spin ${DECORATION_MOTION.spin.durationMs / 1000}s linear infinite`);
    expect(animate.slide).toBe(`bh-slide ${DECORATION_MOTION.slide.durationMs / 1000}s linear infinite`);
    expect(animate.grow).toBe(`bh-grow ${DECORATION_MOTION.grow.durationMs / 1000}s linear infinite`);
  });

  it("grows from 0.4 (the bh-grow keyframes)", () => {
    expect(DECORATION_MOTION.grow.fromScaleX).toBe(0.4);
  });
});
