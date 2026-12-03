import type { MenuOverlayRecipe } from "./types.ts";

/** Playful menu: a fullscreen paper sheet with huge ruled links. */
export function menuOverlayPlayfulRecipe(): MenuOverlayRecipe {
  return {
    trigger: {
      box: { layout: "inlineRow", h: 11, radius: "full", bg: "ink", px: 6, font: "display", text: "sm", weight: "bold", uppercase: true, tracking: "wide", fg: "paper" },
      lift: true,
      focusRing: false,
    },
    overlay: { box: { bg: "paper" }, focusRing: false },
    panel: { box: { p: 6, fg: "ink" }, focusRing: false },
    close: {
      box: { mlAuto: true, layout: "row", align: "center", h: 11, radius: "full", border: { width: 2, color: "ink" }, px: 6, font: "display", text: "sm", weight: "bold", uppercase: true },
      focusRing: false,
    },
    list: { box: { mt: 8, border: { width: 2, color: "ink" }, borderSide: "top" }, focusRing: false },
    item: { box: { border: { width: 2, color: "ink" }, borderSide: "bottom" }, focusRing: false },
    link: {
      box: { px: 2, py: 4, font: "display", text: "5xl", weight: "extrabold", uppercase: true, leading: "none" },
      hover: { bg: "yellow" },
      current: { bg: "ink", fg: "paper" },
      focusRing: true,
    },
    secondary: { box: { mt: 8, font: "body", text: "xs", uppercase: true, tracking: "label" }, focusRing: false },
  };
}
