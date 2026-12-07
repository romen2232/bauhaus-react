import type { BoxStyle, FieldState, StateStyle } from "@bauhaus/core";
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
  md: "rounded-md",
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
  inlineFlex: "inline-flex",
  column: "flex flex-col",
};

export const ALIGN: Partial<Record<NonNullable<BoxStyle["align"]>, string>> = { start: "items-start", center: "items-center", stretch: "items-stretch", end: "items-end", baseline: "items-baseline" };
export const SELF: Partial<Record<NonNullable<BoxStyle["self"]>, string>> = { center: "self-center" };
export const JUSTIFY: Partial<Record<NonNullable<BoxStyle["justify"]>, string>> = { end: "justify-end", center: "justify-center", between: "justify-between", around: "justify-around" };
export const GROW = "flex-1";
export const OVERFLOW_HIDDEN = "overflow-hidden";
export const RELATIVE = "relative";
export const ABSOLUTE = "absolute";
export const ABSOLUTE_Y_0 = "inset-y-0";
export const ABSOLUTE_TOP: Record<number, string> = { 0: "top-0", 4: "top-4" };
export const ABSOLUTE_BOTTOM: Record<number, string> = { 0: "bottom-0" };
export const ABSOLUTE_LEFT: Record<number, string> = { 0: "left-0", 4: "left-4" };
export const ABSOLUTE_RIGHT: Record<number, string> = { 0: "right-0" };
export const WIDTH: Record<number, string> = { 0.5: "w-0.5", 2: "w-2", 11: "w-11", 12: "w-12" };

export const GAP: Record<number, string> = { 0.5: "gap-0.5", 1: "gap-1", 2: "gap-2", 3: "gap-3", 4: "gap-4", 6: "gap-6" };
export const GAP_EM: Record<0.25, string> = { 0.25: "gap-[0.25em]" };
export const HEIGHT: Record<number, string> = { 6: "h-6", 7: "h-7", 8: "h-8", 11: "h-11", 14: "h-14", 40: "h-40" };
export const SIZE: Record<number, string> = { 2: "size-2", 2.5: "size-2.5", 3: "size-3", 3.5: "size-3.5", 4: "size-4", 5: "size-5", 6: "size-6", 8: "size-8", 11: "size-11", 14: "size-14" };
export const SHRINK0 = "shrink-0";
export const PADDING_Y: Record<number, string> = { 1: "py-1", 2: "py-2", 3: "py-3", 4: "py-4" };
export const PADDING: Record<number, string> = { 1: "p-1", 1.5: "p-1.5", 2: "p-2", 4: "p-4", 6: "p-6" }
export const MIN_HEIGHT: Record<number, string> = { 24: "min-h-24", 96: "min-h-96" }
export const MIN_WIDTH: Record<number, string> = { 11: "min-w-11", 14: "min-w-14", 16: "min-w-16" };
export const WIDTH_FULL = "w-full";
export const NORMAL_CASE = "normal-case";
export const MARGIN_LEFT: Record<number, string> = { 0.5: "ml-0.5", 1: "ml-1", 2: "ml-2" };
export const MARGIN_TOP: Record<number, string> = { 8: "mt-8", 0.5: "mt-0.5", 1: "mt-1", 1.5: "mt-1.5" };
/** Placeholder text colour for native `<input>`s, which expose no state attribute for it. */
export const PLACEHOLDER_FG: Partial<Record<ColorToken, string>> = {
  mutedText: "placeholder:text-bh-muted-text",
  charcoal: "placeholder:text-bh-charcoal",
};
/** Charcoal 85% over sand. Written out in full: Tailwind only generates classes it finds as static literals. */
export const PLACEHOLDER_FG_MIX: Record<NonNullable<StateStyle["fgMix"]>, string> = {
  softPlaceholder: "placeholder:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]",
};
/** `fgMix` per field state; only `placeholder` has one. */
export const ON_FG_MIX: Partial<Record<FieldState, Record<NonNullable<StateStyle["fgMix"]>, string>>> = {
  placeholder: { softPlaceholder: "data-[placeholder]:text-[color-mix(in_srgb,var(--color-bh-charcoal)_85%,var(--color-bh-sand))]" },
};
/** The invalid ring, read from the slot's own state or from its `group`. */
export const ON_RING: Partial<Record<FieldState, Partial<Record<ColorToken, string>>>> = {
  invalid: { red: "data-[invalid]:ring-2 data-[invalid]:ring-bh-red" },
};
export const GROUP_ON_RING: Partial<Record<FieldState, Partial<Record<ColorToken, string>>>> = {
  invalid: { red: "group-data-[invalid]:ring-2 group-data-[invalid]:ring-bh-red" },
};
/** The 2px top rule over a 1px frame. */
export const RULE_TOP: Partial<Record<ColorToken, string>> = { ink: "border-t-2 border-t-bh-ink" };
export const MT_AUTO = "mt-auto";
export const ML_AUTO = "ml-auto";
export const MT_NEG_PX = "-mt-px";
export const GRAYSCALE = "grayscale";
export const PADDING_TOP: Record<number, string> = { 2: "pt-2", 3: "pt-3", 4: "pt-4", 6: "pt-6" };
export const PADDING_BOTTOM: Record<number, string> = { 2: "pb-2", 3: "pb-3", 6: "pb-6" };
export const PADDING_LEFT: Record<number, string> = { 3: "pl-3", 6: "pl-6" };
export const PADDING_RIGHT: Record<number, string> = { 4: "pr-4" };
export const PADDING_X: Record<number, string> = { 0: "px-0", 2: "px-2", 3: "px-3", 4: "px-4", 5: "px-5", 6: "px-6", 8: "px-8" };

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
  yellow: "hover:bg-bh-yellow",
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
  ink: "aria-[current=page]:bg-bh-ink",
  charcoal: "aria-[current=page]:bg-bh-charcoal",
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

// Field states: `data-[state]:*` reads the attribute the base sets; `group-data-[state]:*` reads it on a `group` ancestor.
// Only the states each prop needs are listed. A missing entry means the recipe uses a state this table lacks.

export const ON_BG: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "data-[checked]:bg-bh-paper",
    paperWhite: "data-[checked]:bg-bh-paper-white",
    ink: "data-[checked]:bg-bh-ink",
    charcoal: "data-[checked]:bg-bh-charcoal",
    rule: "data-[checked]:bg-bh-rule",
    muted: "data-[checked]:bg-bh-muted",
    mutedText: "data-[checked]:bg-bh-muted-text",
    red: "data-[checked]:bg-bh-red",
    yellow: "data-[checked]:bg-bh-yellow",
    blue: "data-[checked]:bg-bh-blue",
    navy: "data-[checked]:bg-bh-navy",
    sky: "data-[checked]:bg-bh-sky",
    pink: "data-[checked]:bg-bh-pink",
    orange: "data-[checked]:bg-bh-orange",
    sand: "data-[checked]:bg-bh-sand",
    teal: "data-[checked]:bg-bh-teal",
    khaki: "data-[checked]:bg-bh-khaki",
    accent: "data-[checked]:bg-bh-accent",
  },
  selected: {
    paper: "data-[selected]:bg-bh-paper",
    paperWhite: "data-[selected]:bg-bh-paper-white",
    ink: "data-[selected]:bg-bh-ink",
    charcoal: "data-[selected]:bg-bh-charcoal",
    rule: "data-[selected]:bg-bh-rule",
    muted: "data-[selected]:bg-bh-muted",
    mutedText: "data-[selected]:bg-bh-muted-text",
    red: "data-[selected]:bg-bh-red",
    yellow: "data-[selected]:bg-bh-yellow",
    blue: "data-[selected]:bg-bh-blue",
    navy: "data-[selected]:bg-bh-navy",
    sky: "data-[selected]:bg-bh-sky",
    pink: "data-[selected]:bg-bh-pink",
    orange: "data-[selected]:bg-bh-orange",
    sand: "data-[selected]:bg-bh-sand",
    teal: "data-[selected]:bg-bh-teal",
    khaki: "data-[selected]:bg-bh-khaki",
    accent: "data-[selected]:bg-bh-accent",
  },
  focused: {
    paper: "data-[focused]:bg-bh-paper",
    paperWhite: "data-[focused]:bg-bh-paper-white",
    ink: "data-[focused]:bg-bh-ink",
    charcoal: "data-[focused]:bg-bh-charcoal",
    rule: "data-[focused]:bg-bh-rule",
    muted: "data-[focused]:bg-bh-muted",
    mutedText: "data-[focused]:bg-bh-muted-text",
    red: "data-[focused]:bg-bh-red",
    yellow: "data-[focused]:bg-bh-yellow",
    blue: "data-[focused]:bg-bh-blue",
    navy: "data-[focused]:bg-bh-navy",
    sky: "data-[focused]:bg-bh-sky",
    pink: "data-[focused]:bg-bh-pink",
    orange: "data-[focused]:bg-bh-orange",
    sand: "data-[focused]:bg-bh-sand",
    teal: "data-[focused]:bg-bh-teal",
    khaki: "data-[focused]:bg-bh-khaki",
    accent: "data-[focused]:bg-bh-accent",
  },
  open: {
    paper: "data-[open]:bg-bh-paper",
    paperWhite: "data-[open]:bg-bh-paper-white",
    ink: "data-[open]:bg-bh-ink",
    charcoal: "data-[open]:bg-bh-charcoal",
    rule: "data-[open]:bg-bh-rule",
    muted: "data-[open]:bg-bh-muted",
    mutedText: "data-[open]:bg-bh-muted-text",
    red: "data-[open]:bg-bh-red",
    yellow: "data-[open]:bg-bh-yellow",
    blue: "data-[open]:bg-bh-blue",
    navy: "data-[open]:bg-bh-navy",
    sky: "data-[open]:bg-bh-sky",
    pink: "data-[open]:bg-bh-pink",
    orange: "data-[open]:bg-bh-orange",
    sand: "data-[open]:bg-bh-sand",
    teal: "data-[open]:bg-bh-teal",
    khaki: "data-[open]:bg-bh-khaki",
    accent: "data-[open]:bg-bh-accent",
  },
};

export const ON_FG: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "data-[checked]:text-bh-paper",
    paperWhite: "data-[checked]:text-bh-paper-white",
    ink: "data-[checked]:text-bh-ink",
    charcoal: "data-[checked]:text-bh-charcoal",
    rule: "data-[checked]:text-bh-rule",
    muted: "data-[checked]:text-bh-muted",
    mutedText: "data-[checked]:text-bh-muted-text",
    red: "data-[checked]:text-bh-red",
    yellow: "data-[checked]:text-bh-yellow",
    blue: "data-[checked]:text-bh-blue",
    navy: "data-[checked]:text-bh-navy",
    sky: "data-[checked]:text-bh-sky",
    pink: "data-[checked]:text-bh-pink",
    orange: "data-[checked]:text-bh-orange",
    sand: "data-[checked]:text-bh-sand",
    teal: "data-[checked]:text-bh-teal",
    khaki: "data-[checked]:text-bh-khaki",
    accent: "data-[checked]:text-bh-accent",
  },
  selected: {
    paper: "data-[selected]:text-bh-paper",
    paperWhite: "data-[selected]:text-bh-paper-white",
    ink: "data-[selected]:text-bh-ink",
    charcoal: "data-[selected]:text-bh-charcoal",
    rule: "data-[selected]:text-bh-rule",
    muted: "data-[selected]:text-bh-muted",
    mutedText: "data-[selected]:text-bh-muted-text",
    red: "data-[selected]:text-bh-red",
    yellow: "data-[selected]:text-bh-yellow",
    blue: "data-[selected]:text-bh-blue",
    navy: "data-[selected]:text-bh-navy",
    sky: "data-[selected]:text-bh-sky",
    pink: "data-[selected]:text-bh-pink",
    orange: "data-[selected]:text-bh-orange",
    sand: "data-[selected]:text-bh-sand",
    teal: "data-[selected]:text-bh-teal",
    khaki: "data-[selected]:text-bh-khaki",
    accent: "data-[selected]:text-bh-accent",
  },
  focused: {
    paper: "data-[focused]:text-bh-paper",
    paperWhite: "data-[focused]:text-bh-paper-white",
    ink: "data-[focused]:text-bh-ink",
    charcoal: "data-[focused]:text-bh-charcoal",
    rule: "data-[focused]:text-bh-rule",
    muted: "data-[focused]:text-bh-muted",
    mutedText: "data-[focused]:text-bh-muted-text",
    red: "data-[focused]:text-bh-red",
    yellow: "data-[focused]:text-bh-yellow",
    blue: "data-[focused]:text-bh-blue",
    navy: "data-[focused]:text-bh-navy",
    sky: "data-[focused]:text-bh-sky",
    pink: "data-[focused]:text-bh-pink",
    orange: "data-[focused]:text-bh-orange",
    sand: "data-[focused]:text-bh-sand",
    teal: "data-[focused]:text-bh-teal",
    khaki: "data-[focused]:text-bh-khaki",
    accent: "data-[focused]:text-bh-accent",
  },
  placeholder: {
    paper: "data-[placeholder]:text-bh-paper",
    paperWhite: "data-[placeholder]:text-bh-paper-white",
    ink: "data-[placeholder]:text-bh-ink",
    charcoal: "data-[placeholder]:text-bh-charcoal",
    rule: "data-[placeholder]:text-bh-rule",
    muted: "data-[placeholder]:text-bh-muted",
    mutedText: "data-[placeholder]:text-bh-muted-text",
    red: "data-[placeholder]:text-bh-red",
    yellow: "data-[placeholder]:text-bh-yellow",
    blue: "data-[placeholder]:text-bh-blue",
    navy: "data-[placeholder]:text-bh-navy",
    sky: "data-[placeholder]:text-bh-sky",
    pink: "data-[placeholder]:text-bh-pink",
    orange: "data-[placeholder]:text-bh-orange",
    sand: "data-[placeholder]:text-bh-sand",
    teal: "data-[placeholder]:text-bh-teal",
    khaki: "data-[placeholder]:text-bh-khaki",
    accent: "data-[placeholder]:text-bh-accent",
  },
  invalid: {
    paper: "data-[invalid]:text-bh-paper",
    paperWhite: "data-[invalid]:text-bh-paper-white",
    ink: "data-[invalid]:text-bh-ink",
    charcoal: "data-[invalid]:text-bh-charcoal",
    rule: "data-[invalid]:text-bh-rule",
    muted: "data-[invalid]:text-bh-muted",
    mutedText: "data-[invalid]:text-bh-muted-text",
    red: "data-[invalid]:text-bh-red",
    yellow: "data-[invalid]:text-bh-yellow",
    blue: "data-[invalid]:text-bh-blue",
    navy: "data-[invalid]:text-bh-navy",
    sky: "data-[invalid]:text-bh-sky",
    pink: "data-[invalid]:text-bh-pink",
    orange: "data-[invalid]:text-bh-orange",
    sand: "data-[invalid]:text-bh-sand",
    teal: "data-[invalid]:text-bh-teal",
    khaki: "data-[invalid]:text-bh-khaki",
    accent: "data-[invalid]:text-bh-accent",
  },
  disabled: {
    paper: "data-[disabled]:text-bh-paper",
    paperWhite: "data-[disabled]:text-bh-paper-white",
    ink: "data-[disabled]:text-bh-ink",
    charcoal: "data-[disabled]:text-bh-charcoal",
    rule: "data-[disabled]:text-bh-rule",
    muted: "data-[disabled]:text-bh-muted",
    mutedText: "data-[disabled]:text-bh-muted-text",
    red: "data-[disabled]:text-bh-red",
    yellow: "data-[disabled]:text-bh-yellow",
    blue: "data-[disabled]:text-bh-blue",
    navy: "data-[disabled]:text-bh-navy",
    sky: "data-[disabled]:text-bh-sky",
    pink: "data-[disabled]:text-bh-pink",
    orange: "data-[disabled]:text-bh-orange",
    sand: "data-[disabled]:text-bh-sand",
    teal: "data-[disabled]:text-bh-teal",
    khaki: "data-[disabled]:text-bh-khaki",
    accent: "data-[disabled]:text-bh-accent",
  },
};

export const ON_BORDER: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "data-[checked]:border-bh-paper",
    paperWhite: "data-[checked]:border-bh-paper-white",
    ink: "data-[checked]:border-bh-ink",
    charcoal: "data-[checked]:border-bh-charcoal",
    rule: "data-[checked]:border-bh-rule",
    muted: "data-[checked]:border-bh-muted",
    mutedText: "data-[checked]:border-bh-muted-text",
    red: "data-[checked]:border-bh-red",
    yellow: "data-[checked]:border-bh-yellow",
    blue: "data-[checked]:border-bh-blue",
    navy: "data-[checked]:border-bh-navy",
    sky: "data-[checked]:border-bh-sky",
    pink: "data-[checked]:border-bh-pink",
    orange: "data-[checked]:border-bh-orange",
    sand: "data-[checked]:border-bh-sand",
    teal: "data-[checked]:border-bh-teal",
    khaki: "data-[checked]:border-bh-khaki",
    accent: "data-[checked]:border-bh-accent",
  },
  selected: {
    paper: "data-[selected]:border-bh-paper",
    paperWhite: "data-[selected]:border-bh-paper-white",
    ink: "data-[selected]:border-bh-ink",
    charcoal: "data-[selected]:border-bh-charcoal",
    rule: "data-[selected]:border-bh-rule",
    muted: "data-[selected]:border-bh-muted",
    mutedText: "data-[selected]:border-bh-muted-text",
    red: "data-[selected]:border-bh-red",
    yellow: "data-[selected]:border-bh-yellow",
    blue: "data-[selected]:border-bh-blue",
    navy: "data-[selected]:border-bh-navy",
    sky: "data-[selected]:border-bh-sky",
    pink: "data-[selected]:border-bh-pink",
    orange: "data-[selected]:border-bh-orange",
    sand: "data-[selected]:border-bh-sand",
    teal: "data-[selected]:border-bh-teal",
    khaki: "data-[selected]:border-bh-khaki",
    accent: "data-[selected]:border-bh-accent",
  },
  focused: {
    paper: "data-[focused]:border-bh-paper",
    paperWhite: "data-[focused]:border-bh-paper-white",
    ink: "data-[focused]:border-bh-ink",
    charcoal: "data-[focused]:border-bh-charcoal",
    rule: "data-[focused]:border-bh-rule",
    muted: "data-[focused]:border-bh-muted",
    mutedText: "data-[focused]:border-bh-muted-text",
    red: "data-[focused]:border-bh-red",
    yellow: "data-[focused]:border-bh-yellow",
    blue: "data-[focused]:border-bh-blue",
    navy: "data-[focused]:border-bh-navy",
    sky: "data-[focused]:border-bh-sky",
    pink: "data-[focused]:border-bh-pink",
    orange: "data-[focused]:border-bh-orange",
    sand: "data-[focused]:border-bh-sand",
    teal: "data-[focused]:border-bh-teal",
    khaki: "data-[focused]:border-bh-khaki",
    accent: "data-[focused]:border-bh-accent",
  },
  invalid: {
    paper: "data-[invalid]:border-bh-paper",
    paperWhite: "data-[invalid]:border-bh-paper-white",
    ink: "data-[invalid]:border-bh-ink",
    charcoal: "data-[invalid]:border-bh-charcoal",
    rule: "data-[invalid]:border-bh-rule",
    muted: "data-[invalid]:border-bh-muted",
    mutedText: "data-[invalid]:border-bh-muted-text",
    red: "data-[invalid]:border-bh-red",
    yellow: "data-[invalid]:border-bh-yellow",
    blue: "data-[invalid]:border-bh-blue",
    navy: "data-[invalid]:border-bh-navy",
    sky: "data-[invalid]:border-bh-sky",
    pink: "data-[invalid]:border-bh-pink",
    orange: "data-[invalid]:border-bh-orange",
    sand: "data-[invalid]:border-bh-sand",
    teal: "data-[invalid]:border-bh-teal",
    khaki: "data-[invalid]:border-bh-khaki",
    accent: "data-[invalid]:border-bh-accent",
  },
  open: {
    paper: "data-[open]:border-bh-paper",
    paperWhite: "data-[open]:border-bh-paper-white",
    ink: "data-[open]:border-bh-ink",
    charcoal: "data-[open]:border-bh-charcoal",
    rule: "data-[open]:border-bh-rule",
    muted: "data-[open]:border-bh-muted",
    mutedText: "data-[open]:border-bh-muted-text",
    red: "data-[open]:border-bh-red",
    yellow: "data-[open]:border-bh-yellow",
    blue: "data-[open]:border-bh-blue",
    navy: "data-[open]:border-bh-navy",
    sky: "data-[open]:border-bh-sky",
    pink: "data-[open]:border-bh-pink",
    orange: "data-[open]:border-bh-orange",
    sand: "data-[open]:border-bh-sand",
    teal: "data-[open]:border-bh-teal",
    khaki: "data-[open]:border-bh-khaki",
    accent: "data-[open]:border-bh-accent",
  },
};

export const ON_OPACITY: Partial<Record<FieldState, Record<0 | 50 | 60 | 100, string>>> = {
  disabled: { 0: "data-[disabled]:opacity-0", 50: "data-[disabled]:opacity-50", 60: "data-[disabled]:opacity-60", 100: "data-[disabled]:opacity-100" },
};

/** Horizontal shift while a state is on (a switch thumb's travel). Add a row before a recipe uses a new distance. */
export const ON_TRANSLATE_X: Partial<Record<FieldState, Record<number, string>>> = {
  checked: { 24: "data-[checked]:translate-x-6" },
};

export const GROUP_ON_BG: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "group-data-[checked]:bg-bh-paper",
    paperWhite: "group-data-[checked]:bg-bh-paper-white",
    ink: "group-data-[checked]:bg-bh-ink",
    charcoal: "group-data-[checked]:bg-bh-charcoal",
    rule: "group-data-[checked]:bg-bh-rule",
    muted: "group-data-[checked]:bg-bh-muted",
    mutedText: "group-data-[checked]:bg-bh-muted-text",
    red: "group-data-[checked]:bg-bh-red",
    yellow: "group-data-[checked]:bg-bh-yellow",
    blue: "group-data-[checked]:bg-bh-blue",
    navy: "group-data-[checked]:bg-bh-navy",
    sky: "group-data-[checked]:bg-bh-sky",
    pink: "group-data-[checked]:bg-bh-pink",
    orange: "group-data-[checked]:bg-bh-orange",
    sand: "group-data-[checked]:bg-bh-sand",
    teal: "group-data-[checked]:bg-bh-teal",
    khaki: "group-data-[checked]:bg-bh-khaki",
    accent: "group-data-[checked]:bg-bh-accent",
  },
  selected: {
    paper: "group-data-[selected]:bg-bh-paper",
    paperWhite: "group-data-[selected]:bg-bh-paper-white",
    ink: "group-data-[selected]:bg-bh-ink",
    charcoal: "group-data-[selected]:bg-bh-charcoal",
    rule: "group-data-[selected]:bg-bh-rule",
    muted: "group-data-[selected]:bg-bh-muted",
    mutedText: "group-data-[selected]:bg-bh-muted-text",
    red: "group-data-[selected]:bg-bh-red",
    yellow: "group-data-[selected]:bg-bh-yellow",
    blue: "group-data-[selected]:bg-bh-blue",
    navy: "group-data-[selected]:bg-bh-navy",
    sky: "group-data-[selected]:bg-bh-sky",
    pink: "group-data-[selected]:bg-bh-pink",
    orange: "group-data-[selected]:bg-bh-orange",
    sand: "group-data-[selected]:bg-bh-sand",
    teal: "group-data-[selected]:bg-bh-teal",
    khaki: "group-data-[selected]:bg-bh-khaki",
    accent: "group-data-[selected]:bg-bh-accent",
  },
  focused: {
    paper: "group-data-[focused]:bg-bh-paper",
    paperWhite: "group-data-[focused]:bg-bh-paper-white",
    ink: "group-data-[focused]:bg-bh-ink",
    charcoal: "group-data-[focused]:bg-bh-charcoal",
    rule: "group-data-[focused]:bg-bh-rule",
    muted: "group-data-[focused]:bg-bh-muted",
    mutedText: "group-data-[focused]:bg-bh-muted-text",
    red: "group-data-[focused]:bg-bh-red",
    yellow: "group-data-[focused]:bg-bh-yellow",
    blue: "group-data-[focused]:bg-bh-blue",
    navy: "group-data-[focused]:bg-bh-navy",
    sky: "group-data-[focused]:bg-bh-sky",
    pink: "group-data-[focused]:bg-bh-pink",
    orange: "group-data-[focused]:bg-bh-orange",
    sand: "group-data-[focused]:bg-bh-sand",
    teal: "group-data-[focused]:bg-bh-teal",
    khaki: "group-data-[focused]:bg-bh-khaki",
    accent: "group-data-[focused]:bg-bh-accent",
  },
  open: {
    paper: "group-data-[open]:bg-bh-paper",
    paperWhite: "group-data-[open]:bg-bh-paper-white",
    ink: "group-data-[open]:bg-bh-ink",
    charcoal: "group-data-[open]:bg-bh-charcoal",
    rule: "group-data-[open]:bg-bh-rule",
    muted: "group-data-[open]:bg-bh-muted",
    mutedText: "group-data-[open]:bg-bh-muted-text",
    red: "group-data-[open]:bg-bh-red",
    yellow: "group-data-[open]:bg-bh-yellow",
    blue: "group-data-[open]:bg-bh-blue",
    navy: "group-data-[open]:bg-bh-navy",
    sky: "group-data-[open]:bg-bh-sky",
    pink: "group-data-[open]:bg-bh-pink",
    orange: "group-data-[open]:bg-bh-orange",
    sand: "group-data-[open]:bg-bh-sand",
    teal: "group-data-[open]:bg-bh-teal",
    khaki: "group-data-[open]:bg-bh-khaki",
    accent: "group-data-[open]:bg-bh-accent",
  },
};

export const GROUP_ON_FG: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "group-data-[checked]:text-bh-paper",
    paperWhite: "group-data-[checked]:text-bh-paper-white",
    ink: "group-data-[checked]:text-bh-ink",
    charcoal: "group-data-[checked]:text-bh-charcoal",
    rule: "group-data-[checked]:text-bh-rule",
    muted: "group-data-[checked]:text-bh-muted",
    mutedText: "group-data-[checked]:text-bh-muted-text",
    red: "group-data-[checked]:text-bh-red",
    yellow: "group-data-[checked]:text-bh-yellow",
    blue: "group-data-[checked]:text-bh-blue",
    navy: "group-data-[checked]:text-bh-navy",
    sky: "group-data-[checked]:text-bh-sky",
    pink: "group-data-[checked]:text-bh-pink",
    orange: "group-data-[checked]:text-bh-orange",
    sand: "group-data-[checked]:text-bh-sand",
    teal: "group-data-[checked]:text-bh-teal",
    khaki: "group-data-[checked]:text-bh-khaki",
    accent: "group-data-[checked]:text-bh-accent",
  },
  selected: {
    paper: "group-data-[selected]:text-bh-paper",
    paperWhite: "group-data-[selected]:text-bh-paper-white",
    ink: "group-data-[selected]:text-bh-ink",
    charcoal: "group-data-[selected]:text-bh-charcoal",
    rule: "group-data-[selected]:text-bh-rule",
    muted: "group-data-[selected]:text-bh-muted",
    mutedText: "group-data-[selected]:text-bh-muted-text",
    red: "group-data-[selected]:text-bh-red",
    yellow: "group-data-[selected]:text-bh-yellow",
    blue: "group-data-[selected]:text-bh-blue",
    navy: "group-data-[selected]:text-bh-navy",
    sky: "group-data-[selected]:text-bh-sky",
    pink: "group-data-[selected]:text-bh-pink",
    orange: "group-data-[selected]:text-bh-orange",
    sand: "group-data-[selected]:text-bh-sand",
    teal: "group-data-[selected]:text-bh-teal",
    khaki: "group-data-[selected]:text-bh-khaki",
    accent: "group-data-[selected]:text-bh-accent",
  },
  focused: {
    paper: "group-data-[focused]:text-bh-paper",
    paperWhite: "group-data-[focused]:text-bh-paper-white",
    ink: "group-data-[focused]:text-bh-ink",
    charcoal: "group-data-[focused]:text-bh-charcoal",
    rule: "group-data-[focused]:text-bh-rule",
    muted: "group-data-[focused]:text-bh-muted",
    mutedText: "group-data-[focused]:text-bh-muted-text",
    red: "group-data-[focused]:text-bh-red",
    yellow: "group-data-[focused]:text-bh-yellow",
    blue: "group-data-[focused]:text-bh-blue",
    navy: "group-data-[focused]:text-bh-navy",
    sky: "group-data-[focused]:text-bh-sky",
    pink: "group-data-[focused]:text-bh-pink",
    orange: "group-data-[focused]:text-bh-orange",
    sand: "group-data-[focused]:text-bh-sand",
    teal: "group-data-[focused]:text-bh-teal",
    khaki: "group-data-[focused]:text-bh-khaki",
    accent: "group-data-[focused]:text-bh-accent",
  },
  placeholder: {
    paper: "group-data-[placeholder]:text-bh-paper",
    paperWhite: "group-data-[placeholder]:text-bh-paper-white",
    ink: "group-data-[placeholder]:text-bh-ink",
    charcoal: "group-data-[placeholder]:text-bh-charcoal",
    rule: "group-data-[placeholder]:text-bh-rule",
    muted: "group-data-[placeholder]:text-bh-muted",
    mutedText: "group-data-[placeholder]:text-bh-muted-text",
    red: "group-data-[placeholder]:text-bh-red",
    yellow: "group-data-[placeholder]:text-bh-yellow",
    blue: "group-data-[placeholder]:text-bh-blue",
    navy: "group-data-[placeholder]:text-bh-navy",
    sky: "group-data-[placeholder]:text-bh-sky",
    pink: "group-data-[placeholder]:text-bh-pink",
    orange: "group-data-[placeholder]:text-bh-orange",
    sand: "group-data-[placeholder]:text-bh-sand",
    teal: "group-data-[placeholder]:text-bh-teal",
    khaki: "group-data-[placeholder]:text-bh-khaki",
    accent: "group-data-[placeholder]:text-bh-accent",
  },
  invalid: {
    paper: "group-data-[invalid]:text-bh-paper",
    paperWhite: "group-data-[invalid]:text-bh-paper-white",
    ink: "group-data-[invalid]:text-bh-ink",
    charcoal: "group-data-[invalid]:text-bh-charcoal",
    rule: "group-data-[invalid]:text-bh-rule",
    muted: "group-data-[invalid]:text-bh-muted",
    mutedText: "group-data-[invalid]:text-bh-muted-text",
    red: "group-data-[invalid]:text-bh-red",
    yellow: "group-data-[invalid]:text-bh-yellow",
    blue: "group-data-[invalid]:text-bh-blue",
    navy: "group-data-[invalid]:text-bh-navy",
    sky: "group-data-[invalid]:text-bh-sky",
    pink: "group-data-[invalid]:text-bh-pink",
    orange: "group-data-[invalid]:text-bh-orange",
    sand: "group-data-[invalid]:text-bh-sand",
    teal: "group-data-[invalid]:text-bh-teal",
    khaki: "group-data-[invalid]:text-bh-khaki",
    accent: "group-data-[invalid]:text-bh-accent",
  },
  disabled: {
    paper: "group-data-[disabled]:text-bh-paper",
    paperWhite: "group-data-[disabled]:text-bh-paper-white",
    ink: "group-data-[disabled]:text-bh-ink",
    charcoal: "group-data-[disabled]:text-bh-charcoal",
    rule: "group-data-[disabled]:text-bh-rule",
    muted: "group-data-[disabled]:text-bh-muted",
    mutedText: "group-data-[disabled]:text-bh-muted-text",
    red: "group-data-[disabled]:text-bh-red",
    yellow: "group-data-[disabled]:text-bh-yellow",
    blue: "group-data-[disabled]:text-bh-blue",
    navy: "group-data-[disabled]:text-bh-navy",
    sky: "group-data-[disabled]:text-bh-sky",
    pink: "group-data-[disabled]:text-bh-pink",
    orange: "group-data-[disabled]:text-bh-orange",
    sand: "group-data-[disabled]:text-bh-sand",
    teal: "group-data-[disabled]:text-bh-teal",
    khaki: "group-data-[disabled]:text-bh-khaki",
    accent: "group-data-[disabled]:text-bh-accent",
  },
};

export const GROUP_ON_BORDER: Partial<Record<FieldState, Record<ColorToken, string>>> = {
  checked: {
    paper: "group-data-[checked]:border-bh-paper",
    paperWhite: "group-data-[checked]:border-bh-paper-white",
    ink: "group-data-[checked]:border-bh-ink",
    charcoal: "group-data-[checked]:border-bh-charcoal",
    rule: "group-data-[checked]:border-bh-rule",
    muted: "group-data-[checked]:border-bh-muted",
    mutedText: "group-data-[checked]:border-bh-muted-text",
    red: "group-data-[checked]:border-bh-red",
    yellow: "group-data-[checked]:border-bh-yellow",
    blue: "group-data-[checked]:border-bh-blue",
    navy: "group-data-[checked]:border-bh-navy",
    sky: "group-data-[checked]:border-bh-sky",
    pink: "group-data-[checked]:border-bh-pink",
    orange: "group-data-[checked]:border-bh-orange",
    sand: "group-data-[checked]:border-bh-sand",
    teal: "group-data-[checked]:border-bh-teal",
    khaki: "group-data-[checked]:border-bh-khaki",
    accent: "group-data-[checked]:border-bh-accent",
  },
  selected: {
    paper: "group-data-[selected]:border-bh-paper",
    paperWhite: "group-data-[selected]:border-bh-paper-white",
    ink: "group-data-[selected]:border-bh-ink",
    charcoal: "group-data-[selected]:border-bh-charcoal",
    rule: "group-data-[selected]:border-bh-rule",
    muted: "group-data-[selected]:border-bh-muted",
    mutedText: "group-data-[selected]:border-bh-muted-text",
    red: "group-data-[selected]:border-bh-red",
    yellow: "group-data-[selected]:border-bh-yellow",
    blue: "group-data-[selected]:border-bh-blue",
    navy: "group-data-[selected]:border-bh-navy",
    sky: "group-data-[selected]:border-bh-sky",
    pink: "group-data-[selected]:border-bh-pink",
    orange: "group-data-[selected]:border-bh-orange",
    sand: "group-data-[selected]:border-bh-sand",
    teal: "group-data-[selected]:border-bh-teal",
    khaki: "group-data-[selected]:border-bh-khaki",
    accent: "group-data-[selected]:border-bh-accent",
  },
  focused: {
    paper: "group-data-[focused]:border-bh-paper",
    paperWhite: "group-data-[focused]:border-bh-paper-white",
    ink: "group-data-[focused]:border-bh-ink",
    charcoal: "group-data-[focused]:border-bh-charcoal",
    rule: "group-data-[focused]:border-bh-rule",
    muted: "group-data-[focused]:border-bh-muted",
    mutedText: "group-data-[focused]:border-bh-muted-text",
    red: "group-data-[focused]:border-bh-red",
    yellow: "group-data-[focused]:border-bh-yellow",
    blue: "group-data-[focused]:border-bh-blue",
    navy: "group-data-[focused]:border-bh-navy",
    sky: "group-data-[focused]:border-bh-sky",
    pink: "group-data-[focused]:border-bh-pink",
    orange: "group-data-[focused]:border-bh-orange",
    sand: "group-data-[focused]:border-bh-sand",
    teal: "group-data-[focused]:border-bh-teal",
    khaki: "group-data-[focused]:border-bh-khaki",
    accent: "group-data-[focused]:border-bh-accent",
  },
  invalid: {
    paper: "group-data-[invalid]:border-bh-paper",
    paperWhite: "group-data-[invalid]:border-bh-paper-white",
    ink: "group-data-[invalid]:border-bh-ink",
    charcoal: "group-data-[invalid]:border-bh-charcoal",
    rule: "group-data-[invalid]:border-bh-rule",
    muted: "group-data-[invalid]:border-bh-muted",
    mutedText: "group-data-[invalid]:border-bh-muted-text",
    red: "group-data-[invalid]:border-bh-red",
    yellow: "group-data-[invalid]:border-bh-yellow",
    blue: "group-data-[invalid]:border-bh-blue",
    navy: "group-data-[invalid]:border-bh-navy",
    sky: "group-data-[invalid]:border-bh-sky",
    pink: "group-data-[invalid]:border-bh-pink",
    orange: "group-data-[invalid]:border-bh-orange",
    sand: "group-data-[invalid]:border-bh-sand",
    teal: "group-data-[invalid]:border-bh-teal",
    khaki: "group-data-[invalid]:border-bh-khaki",
    accent: "group-data-[invalid]:border-bh-accent",
  },
  open: {
    paper: "group-data-[open]:border-bh-paper",
    paperWhite: "group-data-[open]:border-bh-paper-white",
    ink: "group-data-[open]:border-bh-ink",
    charcoal: "group-data-[open]:border-bh-charcoal",
    rule: "group-data-[open]:border-bh-rule",
    muted: "group-data-[open]:border-bh-muted",
    mutedText: "group-data-[open]:border-bh-muted-text",
    red: "group-data-[open]:border-bh-red",
    yellow: "group-data-[open]:border-bh-yellow",
    blue: "group-data-[open]:border-bh-blue",
    navy: "group-data-[open]:border-bh-navy",
    sky: "group-data-[open]:border-bh-sky",
    pink: "group-data-[open]:border-bh-pink",
    orange: "group-data-[open]:border-bh-orange",
    sand: "group-data-[open]:border-bh-sand",
    teal: "group-data-[open]:border-bh-teal",
    khaki: "group-data-[open]:border-bh-khaki",
    accent: "group-data-[open]:border-bh-accent",
  },
};

export const GROUP_ON_OPACITY: Partial<Record<FieldState, Record<0 | 50 | 60 | 100, string>>> = {
  disabled: { 0: "group-data-[disabled]:opacity-0", 50: "group-data-[disabled]:opacity-50", 60: "group-data-[disabled]:opacity-60", 100: "group-data-[disabled]:opacity-100" },
};
export const BASE_OPACITY: Record<0 | 50 | 60 | 100, string> = { 0: "opacity-0", 50: "opacity-50", 60: "opacity-60", 100: "opacity-100" };

/** What a `horizontal` group state does to its options. Read from the group root's `data-orientation`, so there is no `data-[horizontal]` form. */
export const GROUP_ON_ROW: Partial<Record<FieldState, string>> = { horizontal: "group-data-[orientation=horizontal]:flex-row" };
export const GROUP_ON_WRAP: Partial<Record<FieldState, string>> = { horizontal: "group-data-[orientation=horizontal]:flex-wrap" };
export const GROUP_ON_GAP_X: Partial<Record<FieldState, Record<number, string>>> = { horizontal: { 6: "group-data-[orientation=horizontal]:gap-x-6" } };

/** Background with alpha. Only the combinations the looks use. */
export const BG_ALPHA: Partial<Record<ColorToken, Partial<Record<40 | 50 | 60 | 80, string>>>> = {
  ink: { 40: "bg-bh-ink/40", 60: "bg-bh-ink/60" },
  charcoal: { 60: "bg-bh-charcoal/60" },
  paper: { 50: "bg-bh-paper/50", 80: "bg-bh-paper/80" },
  rule: { 50: "bg-bh-rule/50" },
};
export const MAX_W: Record<"sm" | "lg" | "2xl", string> = { sm: "max-w-sm", lg: "max-w-lg", "2xl": "max-w-2xl" };
export const WRAP = "flex-wrap";
export const TEXT_ALIGN: Record<"start" | "center" | "end", string> = { start: "text-start", center: "text-center", end: "text-end" };
export const TABULAR = "tabular-nums";
export const SHADOW_HARD_LG = "shadow-bh-hard-lg";
/** Positional background (alpha) overrides. */
export const AT_BG: Record<"odd" | "last", Partial<Record<ColorToken, Partial<Record<40 | 50 | 60 | 80, string>>>>> = {
  odd: { paper: { 50: "odd:bg-bh-paper/50" } },
  last: {},
};
export const AT_NO_BORDER_BOTTOM: Record<"odd" | "last", string> = { odd: "odd:border-b-0", last: "last:border-b-0" };

/** The current item's underline (Swiss menu): a 1px decoration, offset 8. */
export const CURRENT_UNDERLINE = "aria-[current=page]:underline aria-[current=page]:decoration-1 aria-[current=page]:underline-offset-8";

/** Inline-start margin. */
export const MARGIN_START: Record<number, string> = { 2: "ms-2", 5: "ms-5" };

// SVG marks (charts). Literal rows only for the paints the looks use.
export const SVG_FILL: Partial<Record<ColorToken, string>> = {
  red: "fill-bh-red",
  yellow: "fill-bh-yellow",
  blue: "fill-bh-blue",
  navy: "fill-bh-navy",
  sky: "fill-bh-sky",
  pink: "fill-bh-pink",
  orange: "fill-bh-orange",
  ink: "fill-bh-ink",
  paper: "fill-bh-paper",
  paperWhite: "fill-bh-paper-white",
  charcoal: "fill-bh-charcoal",
  rule: "fill-bh-rule",
  muted: "fill-bh-muted",
  mutedText: "fill-bh-muted-text",
  accent: "fill-bh-accent",
};
export const SVG_FILL_ALPHA: Partial<Record<ColorToken, Partial<Record<10 | 65 | 80, string>>>> = {
  charcoal: { 10: "fill-bh-charcoal/10", 65: "fill-bh-charcoal/65", 80: "fill-bh-charcoal/80" },
};
export const SVG_STROKE: Partial<Record<ColorToken, string>> = {
  red: "stroke-bh-red",
  yellow: "stroke-bh-yellow",
  blue: "stroke-bh-blue",
  navy: "stroke-bh-navy",
  sky: "stroke-bh-sky",
  pink: "stroke-bh-pink",
  orange: "stroke-bh-orange",
  ink: "stroke-bh-ink",
  paper: "stroke-bh-paper",
  paperWhite: "stroke-bh-paper-white",
  charcoal: "stroke-bh-charcoal",
  rule: "stroke-bh-rule",
  mutedText: "stroke-bh-muted-text",
  accent: "stroke-bh-accent",
};
export const SVG_STROKE_WIDTH: Record<1 | 2 | 3 | 7, string> = { 1: "stroke-1", 2: "stroke-2", 3: "stroke-[3px]", 7: "stroke-[7px]" };
export const SVG_DASH: Record<"6 4" | "1 4", string> = { "6 4": "[stroke-dasharray:6_4]", "1 4": "[stroke-dasharray:1_4]" };
export const SVG_FONT_SIZE: Record<10 | 11 | 12 | 30, string> = { 10: "text-[10px]", 11: "text-[11px]", 12: "text-xs", 30: "text-3xl" };
export const SVG_FONT_WEIGHT: Record<"normal" | "semibold" | "black", string> = { normal: "font-normal", semibold: "font-semibold", black: "font-black" };
