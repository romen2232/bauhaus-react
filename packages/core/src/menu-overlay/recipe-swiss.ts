import type { MenuOverlayRecipe } from "./types.ts";

const CONTROL = {
  layout: "inlineRow",
  h: 11,
  border: { width: 1, color: "ink" },
  bg: "transparent",
  px: 6,
  text: "sm",
  uppercase: true,
  tracking: "label",
  fg: "ink",
  font: "grotesk",
  weight: "normal",
} as const;

/** Swiss menu: a fullscreen white sheet with large muted links and hairline divisions. */
export function menuOverlaySwissRecipe(): MenuOverlayRecipe {
  return {
    trigger: { box: CONTROL, hover: { bg: "ink", fg: "paperWhite" }, motion: "colors", focusRing: false },
    overlay: { box: { bg: "paperWhite" }, focusRing: false },
    panel: { box: { p: 6, fg: "ink" }, focusRing: false },
    close: { box: { ...CONTROL, mlAuto: true }, hover: { bg: "ink", fg: "paperWhite" }, motion: "colors", focusRing: false },
    list: { box: { mt: 8, border: { width: 1, color: "rule" }, borderSide: "top" }, focusRing: false },
    item: { box: { border: { width: 1, color: "rule" }, borderSide: "bottom" }, focusRing: false },
    link: {
      box: { px: 2, py: 4, text: "5xl", leading: "none", fg: "mutedText", font: "grotesk", weight: "normal", tracking: "display" },
      hover: { fg: "ink" },
      motion: "colors",
      current: { fg: "ink", underline: true },
      focusRing: true,
    },
    secondary: { box: { mt: 8, fg: "mutedText", font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label" }, focusRing: false },
  };
}
