import type { Recipe } from "../recipe/types.ts";

/** Swiss tag: outlined, uppercase micro label. */
export function tagSwissRecipe(): Recipe<"root"> {
  return {
    root: {
      box: {
        self: "start",
        px: 2,
        py: 1,
        border: { width: 1, color: "ink" },
        fg: "ink",
        font: "grotesk",
        weight: "normal",
        text: "label11",
        uppercase: true,
        tracking: "label",
      },
      focusRing: false,
    },
  };
}
