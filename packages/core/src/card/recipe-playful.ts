import type { Recipe } from "../recipe/types.ts";
import type { CardRecipeOptions } from "./types.ts";

type Slots = "root" | "header" | "body" | "footer";

/** Playful card: sharp ink-bordered panel with a hard shadow; linked, the shadow grows and the card lifts. */
export function cardPlayfulRecipe({ linked }: CardRecipeOptions): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", radius: "none", border: { width: 2, color: "ink" }, bg: "paper", fg: "ink" },
      shadow: "hard",
      lift: linked,
      focusRing: linked,
    },
    header: {
      box: { borderSide: "bottom", border: { width: 2, color: "ink" }, p: 4, font: "display", text: "lg", weight: "bold", uppercase: true },
      focusRing: false,
    },
    body: { box: { p: 4, font: "body", text: "sm" }, focusRing: false },
    footer: {
      box: { borderSide: "top", border: { width: 2, color: "ink" }, p: 4, font: "body", text: "xs", uppercase: true, tracking: "label" },
      focusRing: false,
    },
  };
}
