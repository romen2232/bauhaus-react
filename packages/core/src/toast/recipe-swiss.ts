import type { ToastRecipe } from "./types.ts";

/** Swiss toast: paper-white with a 2px ink top rule over a 1px rule frame; the action is underlined text. */
export function toastSwissRecipe(): ToastRecipe {
  return {
    toast: { box: { layout: "row", align: "center", gap: 3, bg: "paperWhite", fg: "ink", border: { width: 1, color: "rule" }, borderSide: "notTop", ruleTop: { width: 2, color: "ink" } }, focusRing: true },
    content: { box: { layout: "column", gap: 1, px: 5, py: 3 }, focusRing: false },
    title: { box: { font: "grotesk", weight: "normal", tracking: "display", text: "base" }, focusRing: false },
    description: { box: { font: "grotesk", text: "sm" }, focusRing: false },
    action: { box: { font: "grotesk", text: "label11", weight: "normal", uppercase: true, tracking: "label", underline: { thickness: 1, offset: 4 } }, focusRing: false },
    controls: { box: { layout: "row", align: "center", gap: 3, pe: 5 }, focusRing: false },
    close: { box: { font: "grotesk", text: "lg", weight: "normal" }, focusRing: false },
    marker: { box: {}, focusRing: false },
  };
}
