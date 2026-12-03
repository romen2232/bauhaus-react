/** Shared geometry types for the chart layouts. Every number is finite and rounded to 2 decimals. */
export type Segment = { x1: number; y1: number; x2: number; y2: number };
export type ChartLabel = { x: number; y: number; text: string; anchor: "start" | "middle" | "end"; middle?: true };
export type HitArea = { index: number; x: number; y: number; width: number; height: number; tooltip: { x: number; y: number; text: string } };
