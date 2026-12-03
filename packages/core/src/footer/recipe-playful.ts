import type { Recipe } from "../recipe/types.ts";

type Slots = "root" | "grid" | "column" | "bottom";

/** Playful footer: columns in a ruled grid, with a ruled bottom row. */
export function footerPlayfulRecipe(): Recipe<Slots> {
  return {
    root: { box: { bg: "paper", fg: "ink" }, focusRing: false },
    grid: { box: { border: { width: 1, color: "rule" } }, focusRing: false },
    column: { box: { p: 6, font: "body", text: "sm" }, focusRing: false },
    bottom: {
      box: { borderSide: "notTop", border: { width: 1, color: "rule" }, px: 6, py: 3, font: "body", text: "label11", uppercase: true, tracking: "label" },
      focusRing: false,
    },
  };
}
