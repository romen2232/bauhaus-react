import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import type { CheckboxRecipe } from "./types.ts";

/** Swiss checkbox: a square hairline box that turns solid ink when checked. */
export function checkboxSwissRecipe(): CheckboxRecipe {
  return {
    ...toggleFieldPartsRecipe("swiss"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    box: {
      box: { mt: 0.5, layout: "row", align: "center", justify: "center", size: 6, shrink0: true, radius: "none", border: { width: 1, color: "ink" }, bg: "transparent" },
      on: { checked: { bg: "ink", fg: "paperWhite" }, invalid: INVALID_CONTROL.swiss },
      motion: "colors",
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("swiss"),
    indicator: { box: { font: "grotesk", text: "base", weight: "normal", leading: "none" }, focusRing: false },
  };
}
