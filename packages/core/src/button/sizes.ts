import type { TextToken } from "@bauhaus/tokens";
import type { ButtonSize } from "./types.ts";

/** Height and horizontal padding in spacing units, plus the text step. Same in every look. */
export const BUTTON_SIZES: Record<ButtonSize, { h: number; px: number; text: TextToken }> = {
  sm: { h: 8, px: 4, text: "xs" },
  md: { h: 11, px: 6, text: "sm" },
  lg: { h: 14, px: 8, text: "base" },
};
