export type TextToken = "xs" | "sm" | "base" | "xl" | "label11";
export type TrackingToken = "normal" | "wide" | "label";

export const text: Record<TextToken, { size: number; line: number }> = {
  xs: { size: 12, line: 16 },
  sm: { size: 14, line: 20 },
  base: { size: 16, line: 24 },
  xl: { size: 20, line: 28 },
  label11: { size: 11, line: 16 },
};

/** Letter spacing in em. */
export const tracking: Record<TrackingToken, number> = { normal: 0, wide: 0.025, label: 0.1 };
