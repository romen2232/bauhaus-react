import type { Recipe } from "../recipe/types.ts";
import { CHIP_ICON } from "./icon-slot.ts";

/** Swiss chip: sharp outline, no fill. */
export function chipSwissRecipe(): Recipe<"root" | "icon"> {
  return {
    root: {
      box: {
        layout: "inlineRow",
        gap: 2,
        px: 3,
        py: 1,
        border: { width: 1, color: "ink" },
        fg: "ink",
        font: "grotesk",
        weight: "normal",
        text: "xs",
      },
      focusRing: false,
    },
    icon: CHIP_ICON,
  };
}
