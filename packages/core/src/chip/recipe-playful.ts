import type { Recipe } from "../recipe/types.ts";
import { CHIP_ICON } from "./icon-slot.ts";

/** Playful chip: ink pill with an uppercase label. */
export function chipPlayfulRecipe(): Recipe<"root" | "icon"> {
  return {
    root: {
      box: {
        layout: "inlineRow",
        gap: 2,
        px: 3,
        py: 1,
        radius: "full",
        bg: "ink",
        fg: "paper",
        font: "body",
        weight: "semibold",
        text: "label11",
        uppercase: true,
        tracking: "label",
      },
      focusRing: false,
    },
    icon: CHIP_ICON,
  };
}
