import type { Recipe } from "../recipe/types.ts";
import { CHIP_ICON } from "./icon-slot.ts";

/** Soft chip: charcoal pill, regular weight, no border. */
export function chipSoftRecipe(): Recipe<"root" | "icon"> {
  return {
    root: {
      box: { layout: "inlineRow", gap: 2, px: 3, py: 1, radius: "full", bg: "charcoal", fg: "paper", font: "body", weight: "normal", text: "xs" },
      focusRing: false,
    },
    icon: CHIP_ICON,
  };
}
