import type { Recipe } from "../recipe/types.ts";

/** Soft link: never underlined, darkens on hover. */
export function textLinkSoftRecipe(): Recipe<"root" | "arrow"> {
  return {
    root: {
      box: { layout: "inline", gap: 2, font: "display", weight: "normal", fg: "ink", noUnderline: true },
      hover: { fg: "charcoal" },
      motion: "colors",
      focusRing: true,
    },
    arrow: { box: {}, focusRing: false },
  };
}
