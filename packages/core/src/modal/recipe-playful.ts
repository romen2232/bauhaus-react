import type { ModalRecipe } from "./types.ts";

/** Playful modal: an ink-framed paper panel on the large hard shadow, over a 60% ink scrim. */
export function modalPlayfulRecipe(): ModalRecipe {
  return {
    scrim: { box: { bg: "ink", alpha: 60 }, focusRing: false },
    panel: { box: { bg: "paper", fg: "ink", border: { width: 2, color: "ink" } }, shadow: "hardLg", focusRing: false },
    header: { box: { px: 6, py: 4, border: { width: 2, color: "ink" }, borderSide: "bottom" }, focusRing: false },
    title: { box: { font: "display", weight: "black", uppercase: true, text: "2xl" }, focusRing: false },
    body: { box: { px: 6, py: 4, font: "body", text: "base" }, focusRing: false },
    footer: { box: { layout: "row", wrap: true, justify: "end", gap: 3, px: 6, py: 4, border: { width: 2, color: "ink" }, borderSide: "top" }, focusRing: false },
  };
}
