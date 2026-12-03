import type { TextToken } from "@bauhaus/tokens";
import type { IconButtonSize } from "./types.ts";

/** Square side in spacing units, plus the glyph size. Same in every look. */
export const ICON_BUTTON_SIZES: Record<IconButtonSize, { size: number; text: TextToken }> = {
  sm: { size: 8, text: "sm" },
  md: { size: 11, text: "base" },
  lg: { size: 14, text: "xl" },
};
