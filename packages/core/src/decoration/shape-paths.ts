import type { ShapeKind, ShapeRotation } from "./types.ts";

/** Each kind as path data in a 100×100 box: the same outlines the web masks cut. */
export const SHAPE_PATHS: Record<ShapeKind, string> = {
  circle: "M0 50 A50 50 0 1 1 100 50 A50 50 0 1 1 0 50 Z",
  quarter: "M100 100 H0 A100 100 0 0 1 100 0 Z",
  half: "M0 100 A50 50 0 0 1 100 100 Z",
  triangle: "M50 0 L100 100 L0 100 Z",
  square: "M0 0 H100 V100 H0 Z",
  bar: "M12.5 37.5 H87.5 A12.5 12.5 0 0 1 87.5 62.5 H12.5 A12.5 12.5 0 0 1 12.5 37.5 Z",
};

/** Degrees; 270 is -90, as web's `-rotate-90`. */
export const ROTATE_DEG: Record<ShapeRotation, number> = { 0: 0, 90: 90, 180: 180, 270: -90 };
