/** Clamps a progress value to 0..1. NaN counts as 0. */
export const clampProgress = (v: number): number => (Number.isNaN(v) ? 0 : Math.min(Math.max(v, 0), 1));
