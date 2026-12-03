import type { Recipe } from "../recipe/types.ts";
import type { CardRecipeOptions } from "./types.ts";

type Slots = "root" | "header" | "body" | "footer";

/** Swiss card: hairline panel; linked, only the border colour changes on hover. */
export function cardSwissRecipe({ linked }: CardRecipeOptions): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", border: { width: 1, color: "rule" }, bg: "transparent", fg: "ink" },
      ...(linked ? { hover: { border: "ink" as const }, motion: "colors" as const } : {}),
      focusRing: linked,
    },
    header: {
      box: { borderSide: "bottom", border: { width: 1, color: "rule" }, p: 4, text: "lg", font: "grotesk", weight: "normal", tracking: "display" },
      focusRing: false,
    },
    body: { box: { p: 4, font: "grotesk", text: "sm" }, focusRing: false },
    footer: {
      box: { borderSide: "top", border: { width: 1, color: "rule" }, p: 4, text: "xs", uppercase: true, tracking: "label", fg: "mutedText", font: "grotesk" },
      focusRing: false,
    },
  };
}
