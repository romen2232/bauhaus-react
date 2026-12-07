import { TEXT_ON } from "@bauhaus/tokens";
import type { FillColor } from "@bauhaus/tokens";
import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import type { CheckboxRecipe } from "./types.ts";

/** Playful checkbox: a square ink-bordered box that fills with `color` when checked. */
export function checkboxPlayfulRecipe({ color }: { color: FillColor }): CheckboxRecipe {
  return {
    ...toggleFieldPartsRecipe("playful"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    box: {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "none", border: { width: 2, color: "ink" }, bg: "paperWhite" },
      on: { checked: { bg: color, fg: TEXT_ON[color] }, invalid: INVALID_CONTROL.playful },
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("playful"),
    indicator: { box: { font: "body", text: "base", weight: "black", leading: "none" }, focusRing: false },
  };
}
