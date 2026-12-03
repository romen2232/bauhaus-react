/**
 * Timings of the decoration loops, read from the `animate` tokens (a test pins them). `slide` and `grow`
 * run forth and back inside one duration, like their keyframes (0% and 100% equal, 50% the far end).
 */
export const DECORATION_MOTION = {
  spin: { durationMs: 8000 },
  slide: { durationMs: 6000 },
  grow: { durationMs: 6000, fromScaleX: 0.4 },
} as const;
