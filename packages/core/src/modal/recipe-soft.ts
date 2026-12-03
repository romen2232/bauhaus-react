import type { ModalRecipe } from "./types.ts";

/** Soft modal: a rounded paper panel with no borders, over a 60% charcoal scrim. */
export function modalSoftRecipe(): ModalRecipe {
  return {
    scrim: { box: { bg: "charcoal", alpha: 60 }, focusRing: false },
    panel: { box: { bg: "paper", fg: "ink", radius: "soft", overflowHidden: true }, focusRing: false },
    header: { box: { px: 8, pt: 6, pb: 2 }, focusRing: false },
    title: { box: { font: "display", weight: "light", text: "2xl" }, focusRing: false },
    body: { box: { px: 8, py: 2, font: "body", text: "base" }, focusRing: false },
    footer: { box: { layout: "row", wrap: true, justify: "end", gap: 3, px: 8, pt: 2, pb: 6 }, focusRing: false },
  };
}
