import type { BoxStyle } from "@bauhaus/core";
import type { ColorToken, FontToken, TextToken, TrackingToken } from "@bauhaus/tokens";

// Every Tailwind class is a string literal in this file, so a consumer's Tailwind can read it whole.

export const BG: Record<ColorToken, string> = {
  paper: "bg-bh-paper",
  paperWhite: "bg-bh-paper-white",
  ink: "bg-bh-ink",
  charcoal: "bg-bh-charcoal",
  rule: "bg-bh-rule",
  muted: "bg-bh-muted",
  mutedText: "bg-bh-muted-text",
  red: "bg-bh-red",
  yellow: "bg-bh-yellow",
  blue: "bg-bh-blue",
  navy: "bg-bh-navy",
  sky: "bg-bh-sky",
  pink: "bg-bh-pink",
  orange: "bg-bh-orange",
  sand: "bg-bh-sand",
  teal: "bg-bh-teal",
  khaki: "bg-bh-khaki",
  accent: "bg-bh-accent",
};

export const TEXT_COLOR: Record<ColorToken, string> = {
  paper: "text-bh-paper",
  paperWhite: "text-bh-paper-white",
  ink: "text-bh-ink",
  charcoal: "text-bh-charcoal",
  rule: "text-bh-rule",
  muted: "text-bh-muted",
  mutedText: "text-bh-muted-text",
  red: "text-bh-red",
  yellow: "text-bh-yellow",
  blue: "text-bh-blue",
  navy: "text-bh-navy",
  sky: "text-bh-sky",
  pink: "text-bh-pink",
  orange: "text-bh-orange",
  sand: "text-bh-sand",
  teal: "text-bh-teal",
  khaki: "text-bh-khaki",
  accent: "text-bh-accent",
};

export const BORDER_COLOR: Record<ColorToken, string> = {
  paper: "border-bh-paper",
  paperWhite: "border-bh-paper-white",
  ink: "border-bh-ink",
  charcoal: "border-bh-charcoal",
  rule: "border-bh-rule",
  muted: "border-bh-muted",
  mutedText: "border-bh-muted-text",
  red: "border-bh-red",
  yellow: "border-bh-yellow",
  blue: "border-bh-blue",
  navy: "border-bh-navy",
  sky: "border-bh-sky",
  pink: "border-bh-pink",
  orange: "border-bh-orange",
  sand: "border-bh-sand",
  teal: "border-bh-teal",
  khaki: "border-bh-khaki",
  accent: "border-bh-accent",
};

export const BG_TRANSPARENT = "bg-transparent";

/** Single-side borders. Add an entry here before a recipe uses a new side or width. */
export const BORDER_SIDE_WIDTH: Partial<Record<NonNullable<BoxStyle["borderSide"]>, Record<1 | 2, string>>> = {
  top: { 1: "border-t", 2: "border-t-2" },
  bottom: { 1: "border-b", 2: "border-b-2" },
  notTop: { 1: "border-x border-b", 2: "border-x-2 border-b-2" },
};

export const BORDER_TRANSPARENT = "border-transparent";

export const BORDER_WIDTH: Record<1 | 2, string> = { 1: "border", 2: "border-2" };

export const RADIUS: Record<NonNullable<BoxStyle["radius"]>, string> = {
  none: "rounded-none",
  full: "rounded-full",
  soft: "rounded-bh-soft",
};

/** Soft radius on one side only. Add an entry here before a recipe uses a new side. */
export const RADIUS_SOFT_SIDE: Record<NonNullable<BoxStyle["radiusSide"]>, string> = {
  top: "rounded-t-bh-soft",
  bottom: "rounded-b-bh-soft",
};

export const INLINE_CENTER = "inline-flex items-center justify-center";

/** Layouts other than `inlineCenter`. Add an entry here before a recipe uses a new one. */
export const LAYOUT: Partial<Record<NonNullable<BoxStyle["layout"]>, string>> = {
  row: "flex",
  inlineRow: "inline-flex items-center",
  inline: "inline-flex items-baseline",
  inlineBlock: "inline-block",
  column: "flex flex-col",
};

export const ALIGN: Partial<Record<NonNullable<BoxStyle["align"]>, string>> = { center: "items-center", stretch: "items-stretch", end: "items-end" };
export const SELF: Partial<Record<NonNullable<BoxStyle["self"]>, string>> = { center: "self-center" };
export const JUSTIFY: Partial<Record<NonNullable<BoxStyle["justify"]>, string>> = { center: "justify-center", around: "justify-around" };
export const GROW = "flex-1";
export const OVERFLOW_HIDDEN = "overflow-hidden";
export const RELATIVE = "relative";
export const ABSOLUTE = "absolute";
export const ABSOLUTE_Y_0 = "inset-y-0";
export const ABSOLUTE_TOP: Record<number, string> = { 0: "top-0", 4: "top-4" };
export const ABSOLUTE_BOTTOM: Record<number, string> = { 0: "bottom-0" };
export const ABSOLUTE_LEFT: Record<number, string> = { 0: "left-0", 4: "left-4" };
export const ABSOLUTE_RIGHT: Record<number, string> = { 0: "right-0" };
export const WIDTH: Record<number, string> = { 0.5: "w-0.5", 2: "w-2" };

export const GAP: Record<number, string> = { 1: "gap-1", 2: "gap-2", 3: "gap-3", 4: "gap-4", 6: "gap-6" };
export const GAP_EM: Record<0.25, string> = { 0.25: "gap-[0.25em]" };
export const HEIGHT: Record<number, string> = { 8: "h-8", 11: "h-11", 14: "h-14", 40: "h-40" };
export const SIZE: Record<number, string> = { 3.5: "size-3.5", 8: "size-8", 11: "size-11", 14: "size-14" };
export const SHRINK0 = "shrink-0";
export const PADDING_Y: Record<number, string> = { 1: "py-1", 2: "py-2", 3: "py-3", 4: "py-4" };
export const PADDING: Record<number, string> = { 4: "p-4", 6: "p-6" }
export const MIN_HEIGHT: Record<number, string> = { 96: "min-h-96" }
export const MIN_WIDTH: Record<number, string> = { 11: "min-w-11" };
export const MT_AUTO = "mt-auto";
export const ML_AUTO = "ml-auto";
export const MT_NEG_PX = "-mt-px";
export const GRAYSCALE = "grayscale";
export const PADDING_TOP: Record<number, string> = { 2: "pt-2", 4: "pt-4", 6: "pt-6" };
export const PADDING_BOTTOM: Record<number, string> = { 3: "pb-3", 6: "pb-6" };
export const PADDING_LEFT: Record<number, string> = { 6: "pl-6" };
export const PADDING_RIGHT: Record<number, string> = { 4: "pr-4" };
export const PADDING_X: Record<number, string> = { 2: "px-2", 3: "px-3", 4: "px-4", 6: "px-6", 8: "px-8" };

export const FONT: Record<FontToken, string> = {
  display: "font-bh-display",
  body: "font-bh-body",
  grotesk: "font-bh-grotesk",
  mono: "font-bh-mono",
};

export const WEIGHT: Record<NonNullable<BoxStyle["weight"]>, string> = {
  light: "font-light",
  normal: "font-normal",
  semibold: "font-semibold",
  extrabold: "font-extrabold",
  bold: "font-bold",
  black: "font-black",
};

export const TEXT_SIZE: Record<TextToken, string> = {
  xs: "text-xs",
  sm: "text-sm",
  base: "text-base",
  lg: "text-lg",
  xl: "text-xl",
  "2xl": "text-2xl",
  "3xl": "text-3xl",
  "4xl": "text-4xl",
  "5xl": "text-5xl",
  "6xl": "text-6xl",
  "7xl": "text-7xl",
  "8xl": "text-8xl",
  "9xl": "text-9xl",
  label11: "text-[11px]",
};

export const LEADING: Record<NonNullable<BoxStyle["leading"]>, string> = {
  none: "leading-none",
  tight: "leading-tight",
  normal: "leading-normal",
};

export const TRACKING: Record<TrackingToken, string> = {
  tight: "tracking-tight",
  normal: "tracking-normal",
  wide: "tracking-wide",
  label: "tracking-[0.1em]",
  display: "tracking-[-0.03em]",
};

/** Hover colours the shipped looks use. Add an entry here before a recipe uses a new one. */
export const HOVER_BG: Partial<Record<ColorToken, string>> = {
  ink: "hover:bg-bh-ink",
  charcoal: "hover:bg-bh-charcoal",
};
export const HOVER_TEXT: Partial<Record<ColorToken, string>> = {
  ink: "hover:text-bh-ink",
  paper: "hover:text-bh-paper",
  paperWhite: "hover:text-bh-paper-white",
  charcoal: "hover:text-bh-charcoal",
};

/** `hover:` border colours. Add an entry here before a recipe uses a new one. */
export const HOVER_BORDER: Partial<Record<ColorToken, string>> = {
  ink: "hover:border-bh-ink",
};

export const SHADOW_HARD = "shadow-bh-hard";
/** A lifted static shadow: it grows to the large hard shadow and the card moves up-left (no press-in). */
export const SHADOW_HARD_LIFT =
  "hover:shadow-bh-hard-lg motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-x-0.5 motion-safe:hover:-translate-y-0.5";

/** Large hover lift: the card moves 4px up-left onto the large hard shadow (ProjectCard). */
export const LIFT_LARGE =
  "hover:shadow-bh-hard-lg motion-safe:transition-[translate,box-shadow] motion-safe:duration-150 motion-safe:hover:-translate-x-1 motion-safe:hover:-translate-y-1";

export const TRANSFORM_MOTION = "motion-safe:transition-transform motion-safe:duration-150";

export const DIM = "cursor-not-allowed opacity-50";

export const GROUP = "group";

/** `group-hover:` text colours. Add an entry here before a recipe uses a new one. */
export const GROUP_HOVER_TEXT: Partial<Record<ColorToken, string>> = {
  red: "group-hover:text-bh-red",
  ink: "group-hover:text-bh-ink",
};

/** `aria-current` background fills. Add an entry here before a recipe uses a new one. */
export const CURRENT_BG: Partial<Record<ColorToken, string>> = {
  yellow: "aria-[current=page]:bg-bh-yellow",
};

/** `aria-current` text colours. Add an entry here before a recipe uses a new one. */
export const CURRENT_TEXT: Partial<Record<ColorToken, string>> = {
  ink: "aria-[current=page]:text-bh-ink",
  paper: "aria-[current=page]:text-bh-paper",
};

/** `aria-current` border colours. Add an entry here before a recipe uses a new one. */
export const CURRENT_BORDER: Partial<Record<ColorToken, string>> = {
  ink: "aria-[current=page]:border-bh-ink",
};

export const UNDERLINE = "underline";
export const NO_UNDERLINE = "no-underline";
export const HOVER_UNDERLINE = "hover:underline";
export const GROUP_HOVER_UNDERLINE = "group-hover:underline";
export const DECORATION_THICKNESS: Record<1 | 2 | 4, string> = { 1: "decoration-1", 2: "decoration-2", 4: "decoration-4" };
export const UNDERLINE_OFFSET: Record<2 | 4, string> = { 2: "underline-offset-2", 4: "underline-offset-4" };
