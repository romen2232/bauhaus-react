import type { BoxStyle } from "@bauhaus/core";
import { accent, color, font, radius } from "@bauhaus/tokens";
import type { ColorToken, FontToken, FontWeightToken } from "@bauhaus/tokens";

export const hexOf = (token: ColorToken): string => (token === "accent" ? color[accent.ref] : color[token]);

export const RADIUS_PX: Record<NonNullable<BoxStyle["radius"]>, number> = {
  none: 0,
  full: 9999,
  soft: radius.soft,
  /** Tailwind `rounded-md` (0.375rem). */
  md: 6,
};

/** Registered family name for a font and weight; falls back to the regular face. */
export function familyOf(token: FontToken, weight: FontWeightToken = "normal"): string | undefined {
  const { native } = font[token];
  return native[weight] ?? native.normal;
}

/** Pressed lift: the element moves up-left by this much while the shadow stays put. */
export const LIFT_PX = 2;

export const DIM_OPACITY = 0.5;
