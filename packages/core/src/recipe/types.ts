import type { ColorToken, FontToken, FontWeightToken, TextToken, TrackingToken } from "@bauhaus/tokens";
import type { DarkenTone } from "../color/mix.ts";

/** Look rules as token references. An adapter turns these into classes (web) or styles (native). */
export type BoxStyle = {
  layout?: "inlineCenter"; // inline-flex items-center justify-center
  gap?: number; // spacing units
  h?: number;
  px?: number;
  bg?: ColorToken | "transparent";
  fg?: ColorToken;
  border?: { width: 1 | 2; color: ColorToken };
  radius?: "none" | "full" | "soft";
  font?: FontToken;
  weight?: FontWeightToken;
  text?: TextToken;
  uppercase?: boolean;
  tracking?: TrackingToken;
};

export type { DarkenTone };

export type HoverStyle = { bg?: ColorToken; fg?: ColorToken } | { darken: DarkenTone };

export type SlotRecipe = {
  box: BoxStyle;
  /** Web: `hover:*`. Native: applied while pressed. */
  hover?: HoverStyle;
  /** Playful hard-shadow lift and press. */
  lift?: boolean;
  /** Web transition string (colour-only). */
  motion?: "colors";
  /** Disabled visuals. */
  dim?: boolean;
  focusRing: boolean;
};
