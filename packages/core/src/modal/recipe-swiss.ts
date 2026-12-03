import type { ModalRecipe } from "./types.ts";

/** Swiss modal: a white panel with a 2px ink top rule and hairline dividers, over a 40% ink scrim. */
export function modalSwissRecipe(): ModalRecipe {
  return {
    scrim: { box: { bg: "ink", alpha: 40 }, focusRing: false },
    panel: { box: { bg: "paperWhite", fg: "ink", border: { width: 2, color: "ink" }, borderSide: "top" }, focusRing: false },
    header: { box: { px: 6, py: 4, border: { width: 1, color: "rule" }, borderSide: "bottom" }, focusRing: false },
    title: { box: { font: "grotesk", weight: "normal", tracking: "display", text: "3xl" }, focusRing: false },
    body: { box: { px: 6, py: 4, font: "grotesk", text: "base" }, focusRing: false },
    footer: { box: { layout: "row", wrap: true, justify: "end", gap: 3, px: 6, py: 4, border: { width: 1, color: "rule" }, borderSide: "top" }, focusRing: false },
  };
}
