import type { SoftTone } from "@bauhaus/tokens";
import type { ToastRecipe } from "./types.ts";

/** Soft toast: a charcoal pill with paper text and a `tone` dot. */
export function toastSoftRecipe({ tone }: { tone: SoftTone }): ToastRecipe {
  return {
    toast: { box: { layout: "row", align: "center", gap: 3, radius: "full", bg: "charcoal", fg: "paper" }, focusRing: true },
    content: { box: { layout: "column", gap: 0.5, px: 6, py: 3 }, focusRing: false },
    title: { box: { font: "display", text: "sm", weight: "normal" }, focusRing: false },
    description: { box: { font: "body", text: "xs", weight: "normal" }, focusRing: false },
    action: { box: { font: "display", text: "sm", weight: "normal", underline: { offset: 4 } }, focusRing: false },
    controls: { box: { layout: "row", align: "center", gap: 3, pe: 6 }, focusRing: false },
    close: { box: { font: "display", text: "lg", weight: "normal" }, focusRing: false },
    marker: { box: { size: 2, shrink0: true, radius: "full", ms: 5, bg: tone === "neutral" ? "paper" : tone }, focusRing: false },
  };
}
