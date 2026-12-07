import type { BoxStyle } from "@bauhaus/core";
import { accent, color, font, radius } from "@bauhaus/tokens";
import type { ColorToken, FontToken, FontWeightToken } from "@bauhaus/tokens";

export const hexOf = (token: ColorToken): string => (token === "accent" ? color[accent.ref] : color[token]);

export const RADIUS_PX: Record<NonNullable<BoxStyle["radius"]>, number> = {
  none: 0,
  full: 9999,
  soft: radius.soft,
  softSm: radius.softSm,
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

/** `maxW` in px: Tailwind `max-w-sm`, `-lg`, `-2xl`. */
export const MAX_W_PX = { sm: 384, lg: 512, "2xl": 672 } as const;

/** `#rrggbb` plus a percent alpha as `rgba(r,g,b,a)`. */
export function withAlpha(hex: string, percent: number): string {
  const h = hex.replace("#", "");
  const [r, g, b] = [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
  return `rgba(${r},${g},${b},${percent / 100})`;
}
