import type { Recipe } from "../recipe/types.ts";

/** Swiss list card: hairline row with one 2px accent spine. */
export function stackCardSwissRecipe(): Recipe<"root" | "spine" | "body" | "action"> {
  return {
    root: {
      box: { position: "relative", layout: "row", align: "center", gap: 4, border: { width: 1, color: "rule" }, py: 4, pr: 4, pl: 6, fg: "ink" },
      focusRing: false,
    },
    spine: { box: { position: { absolute: { top: 0, bottom: 0, left: 0 } }, w: 0.5, bg: "accent", hidden: true }, focusRing: false },
    body: { box: { grow: true, font: "grotesk" }, focusRing: false },
    action: { box: { shrink0: true }, focusRing: false },
  };
}
