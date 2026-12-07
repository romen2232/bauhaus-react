import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import type { ToastRecipe } from "./types.ts";

/** Playful toast: a solid `tone` fill with an ink frame and the hard shadow. */
export function toastPlayfulRecipe({ tone }: { tone: FillColor }): ToastRecipe {
  return {
    toast: {
      box: { layout: "row", align: "center", gap: 3, bg: tone, fg: TEXT_ON[tone], border: { width: 2, color: "ink" }, uppercase: true, font: "display", weight: "black" },
      shadow: "hard",
      focusRing: true,
    },
    content: { box: { layout: "column", gap: 1, px: 5, py: 3 }, focusRing: false },
    title: { box: { text: "sm", tracking: "wide" }, focusRing: false },
    description: { box: { font: "body", text: "xs", weight: "normal", uppercase: false }, focusRing: false },
    action: { box: { font: "display", text: "xs", weight: "black", uppercase: true, underline: { offset: 4 } }, focusRing: false },
    controls: { box: { layout: "row", align: "center", gap: 3, pe: 5 }, focusRing: false },
    close: { box: { font: "display", text: "lg", weight: "black" }, focusRing: false },
    marker: { box: {}, focusRing: false },
  };
}
