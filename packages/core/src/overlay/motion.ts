import type { OverlayMotion } from "./types.ts";

/** Native overlay motion per look. Swiss's web clip-path wipe becomes a fade: RN has no clip-path. */
export const OVERLAY_MOTION: Record<"playful" | "soft" | "swiss", OverlayMotion> = {
  playful: { durationMs: 150, fromY: -12, fade: true },
  soft: { durationMs: 200, fromY: 8, fade: true },
  swiss: { durationMs: 200, fromY: 0, fade: true },
};
