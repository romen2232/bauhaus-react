import type { Recipe } from "../recipe/types.ts";

/** Soft link: underlined at rest with a faint charcoal rule that firms up to ink on hover. */
export function textLinkSoftRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: {
        layout: "inline",
        gap: 2,
        font: "display",
        weight: "normal",
        fg: "ink",
        underline: { thickness: 1, offset: 4, color: "charcoal", alpha: 40 },
      },
      hover: { decoration: { thickness: 2, color: "ink" } },
      motion: "colors",
      focusRing: true,
    },
    arrow: { box: {}, focusRing: false },
  };
}
