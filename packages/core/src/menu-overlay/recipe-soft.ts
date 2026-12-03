import type { MenuOverlayRecipe } from "./types.ts";

const PILL = { layout: "inlineRow", h: 11, radius: "full", px: 6, font: "display", text: "sm", weight: "normal" } as const;

/** Soft menu: a fullscreen paper sheet with a rounded sand panel; links separated by space, not rules. */
export function menuOverlaySoftRecipe(): MenuOverlayRecipe {
  return {
    trigger: { box: { ...PILL, bg: "charcoal", fg: "paper" }, hover: { darken: "neutral" }, motion: "colors", focusRing: false },
    overlay: { box: { bg: "paper", p: 4 }, focusRing: false },
    panel: { box: { radius: "soft", bg: "sand", p: 6, fg: "ink" }, focusRing: false },
    close: { box: { ...PILL, mlAuto: true, bg: "paper", fg: "ink" }, hover: { darken: "paper" }, motion: "colors", focusRing: false },
    list: { box: { mt: 8, layout: "column", gap: 2 }, focusRing: false },
    item: { box: {}, focusRing: false },
    link: {
      box: { radius: "soft", px: 4, py: 3, font: "display", text: "5xl", weight: "light", leading: "none" },
      hover: { darken: "sand" },
      motion: "colors",
      current: { bg: "charcoal", fg: "paper" },
      focusRing: true,
    },
    secondary: { box: { mt: 8, px: 4, font: "body", text: "sm" }, focusRing: false },
  };
}
