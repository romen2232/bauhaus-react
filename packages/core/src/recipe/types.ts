import type { ColorToken, FontToken, FontWeightToken, TextToken, TrackingToken } from "@bauhaus/tokens";
import type { DarkenTone } from "../color/mix.ts";

/** Underline decoration. Thickness and offset are web-only; native draws a plain underline in the decoration colour. */
export type Underline = {
  thickness?: 1 | 2 | 4;
  offset: 2 | 4;
  /** Decoration colour, `"current"` being the text's own; alpha is a percent (web: `decoration-current/40`; native: `textDecorationColor`). */
  color?: ColorToken | "current";
  alpha?: 40;
};

/** Look rules as token references. An adapter turns these into classes (web) or styles (native). */
export type BoxStyle = {
  layout?: "inlineCenter" | "inlineRow" | "inlineFlex" | "row" | "column" | "inline" | "inlineBlock"; // inlineBlock = web inline-block, no-op on native; inlineCenter = inline-flex centred; inlineRow = inline-flex, items centred, no main-axis centring; inlineFlex = plain inline-flex (native: a row); inline = text flow (web: inline / items-baseline)
  align?: "start" | "center" | "end" | "baseline" | "stretch";
  justify?: "start" | "center" | "end" | "between" | "around";
  grow?: boolean;
  shrink0?: boolean;
  self?: "start" | "center";
  py?: number;
  p?: number;
  pt?: number;
  pb?: number;
  pl?: number;
  pr?: number;
  /** Padding at the inline end, in spacing units (web: `pe-*`; native: `paddingEnd`). */
  pe?: number;
  /** Margin in spacing units (web: `ml-*`, `mt-*`). */
  ml?: number;
  mt?: number;
  /** Margin at the inline start, in spacing units (web: `ms-*`; native: `marginStart`). */
  ms?: number;
  w?: number | "full";
  size?: number;
  minH?: number;
  minW?: number;
  /** Pushes the element to the end of its column (web: `mt-auto`). */
  mtAuto?: boolean;
  /** Pushes the element to the end of its row (web: `ml-auto`). */
  mlAuto?: boolean;
  /** Pulls the element up 1px over the bar rule above it (web: `-mt-px`). */
  mtNegPx?: boolean;
  /** Black-and-white filter (web: `grayscale`; native: `filter: grayscale`). */
  grayscale?: boolean;
  /** `absolute` offsets are spacing units and may be negative to bleed past an edge. `end` is the inline end (web: `end-*`; native: `end`). */
  position?: "relative" | { absolute: { top?: number; right?: number; bottom?: number; left?: number; end?: number } };
  overflowHidden?: boolean;
  /** A 2px rule on the top edge, over the other sides' `border` (web: `border-t-2 border-t-bh-*`; native: `borderTopWidth` / `borderTopColor`). */
  ruleTop?: { width: 2; color: ColorToken };
  /** With `border`, draws only that side. `notTop` is left, right and bottom (web: `border-x border-b`). */
  borderSide?: "top" | "bottom" | "left" | "notTop";
  underline?: Underline;
  /** Explicitly no underline (web: `no-underline`). */
  noUnderline?: boolean;
  leading?: "none" | "tight" | "normal";
  /** aria-hidden and not focusable. */
  hidden?: boolean;
  gap?: number; // spacing units
  /** Gap as a fraction of the font size (web: `gap-[0.25em]`). */
  gapEm?: 0.25;
  h?: number;
  px?: number;
  bg?: ColorToken | "transparent";
  fg?: ColorToken;
  border?: { width: 1 | 2; color: ColorToken | "transparent" };
  radius?: "none" | "full" | "soft" | "softSm" | "md";
  /** With `radius: "soft"`, rounds only the top or bottom corners. */
  radiusSide?: "top" | "bottom";
  font?: FontToken;
  weight?: FontWeightToken | "light" | "semibold" | "extrabold";
  text?: TextToken;
  /** `true` uppercases; `false` resets it (web: `normal-case`), for text nested in an uppercase label. */
  uppercase?: boolean;
  tracking?: TrackingToken;
  /** Percent opacity (web: `opacity-50`). */
  opacity?: 0 | 50 | 60 | 100;
  /** Horizontal shift in px, such as a switch thumb's travel (native: `transform`). */
  translateX?: number;
  /** Max width (web: `max-w-*`; native: 384 / 512 / 672 px). */
  maxW?: "sm" | "lg" | "2xl";
  /**
   * Breaks a word that does not fit its line, such as a long URL (web: `[overflow-wrap:anywhere]`). Native: no style needed,
   * since RN Text already breaks a word that is wider than its line.
   */
  wrapAnywhere?: true;
  /** Lets a row wrap onto the next line (web: `flex-wrap`). */
  wrap?: true;
  textAlign?: "start" | "center" | "end";
  /** Tabular numerals (web: `tabular-nums`; native: `fontVariant`). */
  tabular?: true;
  /** Percent alpha applied to `bg` (web: `bg-bh-ink/60`; native: `rgba`). */
  alpha?: 40 | 50 | 60 | 80;
};

export type { DarkenTone };

export type HoverStyle =
  | {
      bg?: ColorToken;
      alpha?: 40 | 50 | 60 | 80;
      fg?: ColorToken;
      border?: ColorToken;
      underline?: Underline;
      /** Restyles an underline that is already drawn at rest. Native has no thickness: only `color` applies, while pressed. */
      decoration?: { thickness?: 2; color?: ColorToken | "current" };
    }
  | { darken: DarkenTone };

/** What a slot changes while its item is the current one (web: `aria-[current=page]:*`). */
export type CurrentStyle = { bg?: ColorToken; fg?: ColorToken; border?: { width: 1 | 2; color: ColorToken }; dot?: ColorToken; /** Underlines the current item (web: a 1px decoration, offset 8). */ underline?: true };

/** A form control state a slot can restyle. Web reads it from a `data-*` attribute, native from component state. */
export type FieldState = "checked" | "invalid" | "disabled" | "focused" | "placeholder" | "open" | "selected" | "horizontal";

/** Token overrides applied while a `FieldState` is on. */
export type StateStyle = Partial<Pick<BoxStyle, "bg" | "fg" | "border" | "opacity" | "translateX">> & {
  outline?: { width: 1 | 2; color: ColorToken };
  /** A ring drawn outside the box, so it never shifts layout (web: `ring-2 ring-bh-*`; native: an outline). */
  ring?: { width: 2; color: ColorToken };
  /** Overrides `fg` with a mixed colour. `softPlaceholder` is charcoal 85% over sand (4.5:1 on sand; `mutedText` is not). */
  fgMix?: "softPlaceholder";
  /** A 1px rule on the leading edge that appears without shifting layout (web: a `before:` pseudo-element; native: a transparent-to-colour left border). */
  ruleLeft?: ColorToken;
  /** Switches the slot to a row (`horizontal` state: a radio group's options). */
  layout?: "row";
  /** Lets a row wrap onto the next line. */
  wrap?: boolean;
  /** Horizontal gap between items, in spacing units (web: `gap-x-*`). */
  gapX?: number;
};

/** A position in a list a slot can restyle (web: `odd:*`, `last:*`). Native reads it from `SlotState`. */
export type PositionState = "odd" | "last";

/** Overrides applied at a position. `border: { width: 0 }` drops the slot's bottom border. */
export type PositionStyle = { bg?: ColorToken; fg?: ColorToken; alpha?: 40 | 50 | 60 | 80; border?: { width: 0 } };

export type SlotRecipe = {
  box: BoxStyle;
  /** Web: `hover:*`. Native: applied while pressed. */
  hover?: HoverStyle;
  /** Playful hard-shadow lift and press. `"hover"` lifts without the press-in (IconButton); `"large"` lifts 4px onto the large hard shadow (ProjectCard). */
  lift?: boolean | "hover" | "large";
  /** Web transition string: colour-only, or transform for a nudging arrow. */
  motion?: "colors" | "transform";
  /** Disabled visuals. */
  dim?: boolean;
  focusRing: boolean;
  /** Web: `group`. Native: the slot owns the pressed state its children read as `groupPressed`. */
  group?: boolean;
  /** Web: `group-hover:*`. Native: `hover` applies while the group is pressed. */
  hoverFrom?: "group";
  current?: CurrentStyle;
  /** Field-state overrides. Web: `data-[state]:*`. Native: applied while the state is on, in a fixed order. */
  on?: Partial<Record<FieldState, StateStyle>>;
  /** Where `on` reads its state. Web: `data-[x]:` (`"self"`, default) or `group-data-[x]:`. Native: the same state source either way. */
  onFrom?: "self" | "group";
  /** Static hard shadow (Playful card), distinct from `lift`. */
  shadow?: "hard" | "hardLg";
  /** Positional overrides (web: `odd:*` / `last:*`). Native: applied while `SlotState.odd` / `.last` is on. */
  at?: Partial<Record<PositionState, PositionStyle>>;
};

/** One recipe per named slot. A single-slot component such as Button is `Recipe<"root">`. */
export type Recipe<S extends string> = Record<S, SlotRecipe>;
