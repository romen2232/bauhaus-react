import type { Recipe } from "../recipe/types.ts";
import type { CardRecipeOptions } from "./types.ts";

type Slots = "root" | "header" | "body" | "footer";

/** Soft card: rounded charcoal surface with paper text; linked, it darkens. */
export function cardSoftRecipe({ linked }: CardRecipeOptions): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", radius: "soft", bg: "charcoal", fg: "paper" },
      ...(linked ? { hover: { darken: "neutral" as const }, motion: "colors" as const } : {}),
      focusRing: linked,
    },
    header: { box: { px: 6, pt: 6, font: "display", text: "xl", weight: "normal" }, focusRing: false },
    body: { box: { px: 6, py: 4, font: "body", text: "sm" }, focusRing: false },
    footer: { box: { px: 6, pb: 6, font: "body", text: "xs" }, focusRing: false },
  };
}
