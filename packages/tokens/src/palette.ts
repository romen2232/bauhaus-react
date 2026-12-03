import { color } from "./color.ts";

export type FillColor = "red" | "yellow" | "blue" | "navy" | "sky" | "pink" | "orange" | "ink" | "paper";

/** Soft look: the triad encodes meaning only (status, category, step). */
export type SoftTone = "red" | "yellow" | "blue" | "neutral";

const upper = (hex: string) => hex.toUpperCase();

/** Hex values mirrored from theme.css; used for contrast tests and SVG fills. */
export const HEX: Record<FillColor, string> = {
  red: upper(color.red),
  yellow: upper(color.yellow),
  blue: upper(color.blue),
  navy: upper(color.navy),
  sky: upper(color.sky),
  pink: upper(color.pink),
  orange: upper(color.orange),
  ink: upper(color.ink),
  paper: upper(color.paper),
};

/** Text color that passes WCAG AA on each fill. */
export const TEXT_ON: Record<FillColor, "ink" | "paper"> = {
  red: "ink",
  yellow: "ink",
  blue: "paper",
  navy: "paper",
  sky: "ink",
  pink: "ink",
  orange: "ink",
  ink: "paper",
  paper: "ink",
};

/** Hex values mirrored from theme.css for the Soft look; used for contrast tests. */
export const SOFT_HEX: Record<SoftTone | "sand", string> = {
  red: HEX.red,
  yellow: HEX.yellow,
  blue: HEX.blue,
  neutral: upper(color.charcoal),
  sand: upper(color.sand),
};

/** Text color that passes WCAG AA on each Soft tone. */
export const SOFT_TONE_TEXT_ON: Record<SoftTone, "ink" | "paper"> = {
  red: "ink",
  yellow: "ink",
  blue: "paper",
  neutral: "paper",
};

/** Hex values mirrored from theme.css for the Swiss look; used for contrast tests. */
export const SWISS_HEX = {
  white: upper(color.paperWhite),
  ink: HEX.ink,
  mutedText: upper(color.mutedText),
  rule: upper(color.rule),
  accent: HEX.red,
  charcoal: SOFT_HEX.neutral,
} as const;
