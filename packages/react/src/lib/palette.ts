import { HEX, SOFT_HEX, SOFT_TONE_TEXT_ON, SWISS_HEX, TEXT_ON } from "@bauhaus/tokens";
import type { FillColor, SoftTone } from "@bauhaus/tokens";

export { HEX, SOFT_HEX, SOFT_TONE_TEXT_ON, SWISS_HEX, TEXT_ON };
export type { FillColor, SoftTone };

// Literal class strings: the consumer's Tailwind must be able to read them whole.
export const BG_CLASSES: Record<FillColor, string> = {
  red: "bg-bh-red",
  yellow: "bg-bh-yellow",
  blue: "bg-bh-blue",
  navy: "bg-bh-navy",
  sky: "bg-bh-sky",
  pink: "bg-bh-pink",
  orange: "bg-bh-orange",
  ink: "bg-bh-ink",
  paper: "bg-bh-paper",
};

export const FILL_CLASSES: Record<FillColor, string> = {
  red: "bg-bh-red text-bh-ink",
  yellow: "bg-bh-yellow text-bh-ink",
  blue: "bg-bh-blue text-bh-paper",
  navy: "bg-bh-navy text-bh-paper",
  sky: "bg-bh-sky text-bh-ink",
  pink: "bg-bh-pink text-bh-ink",
  orange: "bg-bh-orange text-bh-ink",
  ink: "bg-bh-ink text-bh-paper",
  paper: "bg-bh-paper text-bh-ink",
};

/** SVG fill utilities (charts). Literal strings so the consumer's Tailwind can read them. */
export const SVG_FILL_CLASSES: Record<FillColor, string> = {
  red: "fill-bh-red",
  yellow: "fill-bh-yellow",
  blue: "fill-bh-blue",
  navy: "fill-bh-navy",
  sky: "fill-bh-sky",
  pink: "fill-bh-pink",
  orange: "fill-bh-orange",
  ink: "fill-bh-ink",
  paper: "fill-bh-paper",
};

/** SVG stroke utilities (charts). */
export const SVG_STROKE_CLASSES: Record<FillColor, string> = {
  red: "stroke-bh-red",
  yellow: "stroke-bh-yellow",
  blue: "stroke-bh-blue",
  navy: "stroke-bh-navy",
  sky: "stroke-bh-sky",
  pink: "stroke-bh-pink",
  orange: "stroke-bh-orange",
  ink: "stroke-bh-ink",
  paper: "stroke-bh-paper",
};

export const SOFT_TONE_CLASSES: Record<SoftTone, string> = {
  red: "bg-bh-red text-bh-ink",
  yellow: "bg-bh-yellow text-bh-ink",
  blue: "bg-bh-blue text-bh-paper",
  neutral: "bg-bh-charcoal text-bh-paper",
};

/** SVG fills for the Soft look; `neutral` is charcoal. */
export const SOFT_TONE_SVG_FILL: Record<SoftTone, string> = {
  red: "fill-bh-red",
  yellow: "fill-bh-yellow",
  blue: "fill-bh-blue",
  neutral: "fill-bh-charcoal",
};

/** Soft donut slices cycle three charcoal tints (8.24, 4.86 and about 3.4 against paper). */
export const SOFT_DONUT_TINTS = ["fill-bh-charcoal", "fill-bh-charcoal/80", "fill-bh-charcoal/65"] as const;

/** Sets currentColor for decoration (patterns, strokes). Never use for readable text. */
export const CURRENT_COLOR_CLASSES: Record<FillColor, string> = {
  red: "text-bh-red",
  yellow: "text-bh-yellow",
  blue: "text-bh-blue",
  navy: "text-bh-navy",
  sky: "text-bh-sky",
  pink: "text-bh-pink",
  orange: "text-bh-orange",
  ink: "text-bh-ink",
  paper: "text-bh-paper",
};

/**
 * Soft look hover: a 10% tonal step. Every fill steps darker except `red`, which
 * steps lighter, because a darker red drops ink text below WCAG AA (4.12:1).
 */
export const SOFT_HOVER_CLASSES: Record<SoftTone | "sand" | "paper", string> = {
  red: "hover:bg-[color-mix(in_srgb,var(--color-bh-red)_90%,var(--color-bh-paper))]",
  yellow: "hover:bg-[color-mix(in_srgb,var(--color-bh-yellow)_90%,var(--color-bh-ink))]",
  blue: "hover:bg-[color-mix(in_srgb,var(--color-bh-blue)_90%,var(--color-bh-ink))]",
  neutral: "hover:bg-[color-mix(in_srgb,var(--color-bh-charcoal)_90%,var(--color-bh-ink))]",
  sand: "hover:bg-[color-mix(in_srgb,var(--color-bh-sand)_90%,var(--color-bh-ink))]",
  paper: "hover:bg-[color-mix(in_srgb,var(--color-bh-paper)_90%,var(--color-bh-ink))]",
};
