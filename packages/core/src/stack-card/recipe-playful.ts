import type { FillColor } from "@bauhaus/tokens";
import type { Recipe } from "../recipe/types.ts";

/** Playful list card: ink-bordered row with a coloured spine along its left edge. */
export function stackCardPlayfulRecipe(o: { color: FillColor }): Recipe<"root" | "spine" | "body" | "action"> {
  return {
    root: {
      box: {
        position: "relative",
        layout: "row",
        align: "center",
        gap: 4,
        radius: "none",
        border: { width: 2, color: "ink" },
        bg: "paper",
        py: 4,
        pr: 4,
        pl: 6,
        fg: "ink",
      },
      focusRing: false,
    },
    spine: { box: { position: { absolute: { top: 0, bottom: 0, left: 0 } }, w: 2, bg: o.color, hidden: true }, focusRing: false },
    body: { box: { grow: true, font: "body" }, focusRing: false },
    action: { box: { shrink0: true }, focusRing: false },
  };
}
