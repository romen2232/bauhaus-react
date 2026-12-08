import type { Recipe } from "../recipe/types.ts";
import type { CardRecipeOptions } from "./types.ts";

type Slots = "root" | "header" | "body" | "footer" | "decor" | "cap";

/**
 * Soft card: a rounded paper surface with a 1px charcoal outline, so nested components keep their light-ground
 * colours. The header is a charcoal block with paper text and one red circle bleeding off its trailing top corner
 * (`decor`, hidden from assistive technology); a card without a header shows a thin charcoal band (`cap`) instead.
 * Linked, the surface turns white and the outline ink.
 */
export function cardSoftRecipe({ linked }: CardRecipeOptions): Recipe<Slots> {
  return {
    root: {
      box: { layout: "column", radius: "soft", overflowHidden: true, border: { width: 1, color: "charcoal" }, bg: "paper", fg: "ink" },
      ...(linked ? { hover: { bg: "paperWhite" as const, border: "ink" as const }, motion: "colors" as const } : {}),
      focusRing: linked,
    },
    // pe (64px) keeps header text clear of the 48px of the circle that shows inside the header.
    header: {
      box: { position: "relative", overflowHidden: true, wrapAnywhere: true, p: 6, pe: 16, bg: "charcoal", fg: "paper", font: "display", text: "xl", weight: "normal" },
      focusRing: false,
    },
    decor: { box: { position: { absolute: { top: -8, end: -8 } }, size: 20, radius: "full", bg: "red", hidden: true }, focusRing: false },
    cap: { box: { h: 3, bg: "charcoal", hidden: true }, focusRing: false },
    body: { box: { p: 6, font: "body", text: "sm" }, focusRing: false },
    footer: {
      box: { borderSide: "top", border: { width: 1, color: "charcoal" }, px: 6, py: 4, font: "body", text: "xs", fg: "charcoal" },
      focusRing: false,
    },
  };
}
