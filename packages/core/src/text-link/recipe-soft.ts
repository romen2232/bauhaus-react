import type { Recipe } from "../recipe/types.ts";

/**
 * Soft link: underlined at rest with a faint rule that firms up on hover. It sets no colour: text and rule take the
 * ground's, so the link stays readable on a charcoal surface (a CardSoft header, FooterSoft) as well as on light ones.
 */
export function textLinkSoftRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: {
        layout: "inline",
        gap: 2,
        font: "display",
        weight: "normal",
        underline: { thickness: 1, offset: 4, color: "current", alpha: 40 },
      },
      hover: { decoration: { thickness: 2, color: "current" } },
      motion: "colors",
      focusRing: true,
    },
    arrow: { box: {}, focusRing: false },
  };
}
