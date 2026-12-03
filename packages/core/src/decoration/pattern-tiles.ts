import type { PatternKind } from "./types.ts";

export type PatternMark = { kind: "rect" | "circle"; x: number; y: number; w?: number; h?: number; r?: number };
export type PatternTile = { size: number; draw: PatternMark[] };

/** One repeating tile per pattern: the geometry of the web gradients, as marks in a `size`×`size` box. */
export const PATTERN_TILES: Record<Exclude<PatternKind, "grain">, PatternTile> = {
  "hatch-vertical": { size: 12, draw: [{ kind: "rect", x: 0, y: 0, w: 2, h: 12 }] },
  "hatch-horizontal": { size: 12, draw: [{ kind: "rect", x: 0, y: 0, w: 12, h: 2 }] },
  // The conic gradient colours the top-right and bottom-left quadrants.
  checker: {
    size: 24,
    draw: [
      { kind: "rect", x: 12, y: 0, w: 12, h: 12 },
      { kind: "rect", x: 0, y: 12, w: 12, h: 12 },
    ],
  },
  "grid-paper": {
    size: 24,
    draw: [
      { kind: "rect", x: 0, y: 0, w: 24, h: 1 },
      { kind: "rect", x: 0, y: 0, w: 1, h: 24 },
    ],
  },
  halftone: { size: 10, draw: [{ kind: "circle", x: 5, y: 5, r: 1.5 }] },
};
