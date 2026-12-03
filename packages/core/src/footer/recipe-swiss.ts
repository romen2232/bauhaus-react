import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "grid" | "column" | "bottom";

/** Swiss footer: paper-white cells separated by a hairline grid. */
export function footerSwissRecipe(): Recipe<Slots> {
  return {
    root: { box: { bg: "paperWhite", fg: "ink" }, focusRing: false },
    grid: { box: { border: { width: 1, color: "rule" } }, focusRing: false },
    column: { box: { p: 6, font: "grotesk", text: "sm" }, focusRing: false },
    bottom: {
      box: {
        borderSide: "notTop", border: { width: 1, color: "rule" }, px: 6, py: 3,
        fg: "mutedText", font: "grotesk", weight: "normal", text: "label11", uppercase: true, tracking: "label",
      },
      focusRing: false,
    },
  };
}
