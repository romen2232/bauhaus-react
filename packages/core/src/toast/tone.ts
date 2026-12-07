import { HEX, SOFT_TONE_TEXT_ON } from "@bauhaus/tokens";
import type { FillColor, SoftTone } from "@bauhaus/tokens";

/** The Playful fill for a toast's `tone`: a Soft-only value such as `"neutral"` falls back to blue. */
export const playfulToastTone = (tone: string | undefined): FillColor =>
  tone !== undefined && Object.hasOwn(HEX, tone) ? (tone as FillColor) : "blue";

/** The Soft dot tone for a toast's `tone`: a Playful-only colour such as `"pink"` falls back to neutral. */
export const softToastTone = (tone: string | undefined): SoftTone =>
  tone !== undefined && Object.hasOwn(SOFT_TONE_TEXT_ON, tone) ? (tone as SoftTone) : "neutral";
