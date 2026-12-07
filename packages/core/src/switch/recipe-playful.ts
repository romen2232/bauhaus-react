import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import type { SwitchRecipe } from "./types.ts";

/** Playful switch: an ink-bordered pill whose thumb slides 24px and whose track fills with `color`. */
export function switchPlayfulRecipe({ color }: { color: FillColor }): SwitchRecipe {
  return {
    ...toggleFieldPartsRecipe("playful"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    track: {
      box: { mt: 0.5, layout: "row", align: "center", shrink0: true, h: 7, w: 12, radius: "full", border: { width: 2, color: "ink" }, bg: "paperWhite" },
      on: { checked: { bg: color, fg: TEXT_ON[color] }, invalid: INVALID_CONTROL.playful },
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("playful"),
    thumb: {
      box: { ml: 0.5, size: 4, radius: "full", border: { width: 2, color: "ink" }, bg: "ink" },
      on: { checked: { bg: "paperWhite", translateX: 24 } },
      focusRing: false,
    },
  };
}
