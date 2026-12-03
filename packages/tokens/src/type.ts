export type TextToken = "xs" | "sm" | "base" | "lg" | "xl" | "2xl" | "3xl" | "4xl" | "5xl" | "6xl" | "7xl" | "8xl" | "9xl" | "label11";
export type TrackingToken = "tight" | "normal" | "wide" | "label" | "display";

export const text: Record<TextToken, { size: number; line: number }> = {
  xs: { size: 12, line: 16 },
  sm: { size: 14, line: 20 },
  base: { size: 16, line: 24 },
  lg: { size: 18, line: 28 },
  xl: { size: 20, line: 28 },
  "2xl": { size: 24, line: 32 },
  "3xl": { size: 30, line: 36 },
  "4xl": { size: 36, line: 40 },
  "5xl": { size: 48, line: 48 },
  "6xl": { size: 60, line: 60 },
  "7xl": { size: 72, line: 72 },
  "8xl": { size: 96, line: 96 },
  "9xl": { size: 128, line: 128 },
  label11: { size: 11, line: 16 },
};

/** Letter spacing in em. */
export const tracking: Record<TrackingToken, number> = { tight: -0.025, normal: 0, wide: 0.025, label: 0.1, display: -0.03 };
