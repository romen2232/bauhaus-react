import type { ColorToken, FontToken, FontWeightToken, TextToken, TrackingToken } from "@bauhaus/tokens";
import type { DarkenTone } from "../color/mix.ts";

/** Look rules as token references. An adapter turns these into classes (web) or styles (native). */
export type BoxStyle = {
  layout?: "inlineCenter" | "inlineRow" | "row" | "column" | "inline"; // inlineCenter = inline-flex centred; inlineRow = inline-flex, items centred, no main-axis centring; inline = text flow (web: inline / items-baseline)
  align?: "start" | "center" | "end" | "baseline" | "stretch";
  justify?: "start" | "center" | "end" | "between";
  grow?: boolean;
  shrink0?: boolean;
  self?: "start";
  py?: number;
  p?: number;
  pt?: number;
  pb?: number;
  pl?: number;
  w?: number | "full";
  size?: number;
  minH?: number;
  position?: "relative" | { absolute: { top?: number; right?: number; bottom?: number; left?: number } };
  overflowHidden?: boolean;
  /** With `border`, draws only that side. */
  borderSide?: "top" | "bottom" | "left";
  underline?: { thickness: 1 | 2 | 4; offset: 2 | 4 };
  leading?: "none" | "tight" | "normal";
  /** aria-hidden and not focusable. */
  hidden?: boolean;
  gap?: number; // spacing units
  h?: number;
  px?: number;
  bg?: ColorToken | "transparent";
  fg?: ColorToken;
  border?: { width: 1 | 2; color: ColorToken };
  radius?: "none" | "full" | "soft";
  font?: FontToken;
  weight?: FontWeightToken | "light" | "semibold";
  text?: TextToken;
  uppercase?: boolean;
  tracking?: TrackingToken;
};

export type { DarkenTone };

export type HoverStyle = { bg?: ColorToken; fg?: ColorToken } | { darken: DarkenTone };

/** What a slot changes while its item is the current one (web: `aria-[current=page]:*`). */
export type CurrentStyle = { bg?: ColorToken; fg?: ColorToken; border?: { width: 1 | 2; color: ColorToken }; dot?: ColorToken };

export type SlotRecipe = {
  box: BoxStyle;
  /** Web: `hover:*`. Native: applied while pressed. */
  hover?: HoverStyle;
  /** Playful hard-shadow lift and press. `"hover"` lifts without the press-in (IconButton). */
  lift?: boolean | "hover";
  /** Web transition string (colour-only). */
  motion?: "colors";
  /** Disabled visuals. */
  dim?: boolean;
  focusRing: boolean;
  /** Web: `group`. Native: the slot owns the pressed state its children read as `groupPressed`. */
  group?: boolean;
  /** Web: `group-hover:*`. Native: `hover` applies while the group is pressed. */
  hoverFrom?: "group";
  current?: CurrentStyle;
  /** Static hard shadow (Playful card), distinct from `lift`. */
  shadow?: "hard";
};

/** One recipe per named slot. A single-slot component such as Button is `Recipe<"root">`. */
export type Recipe<S extends string> = Record<S, SlotRecipe>;
