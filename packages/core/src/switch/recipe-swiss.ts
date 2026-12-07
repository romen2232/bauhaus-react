import { INVALID_CONTROL, optionLabelRecipe, toggleFieldPartsRecipe } from "../field/parts.ts";
import type { SwitchRecipe } from "./types.ts";

/** Swiss switch: a square hairline track that turns ink, with a square thumb that travels 18px. */
export function switchSwissRecipe(): SwitchRecipe {
  return {
    ...toggleFieldPartsRecipe("swiss"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    track: {
      box: { mt: 0.5, layout: "row", align: "center", shrink0: true, h: 7, w: 12, radius: "none", border: { width: 1, color: "ink" }, bg: "transparent" },
      on: { checked: { bg: "ink" }, invalid: INVALID_CONTROL.swiss },
      motion: "colors",
      focusRing: false,
    },
    optionLabel: optionLabelRecipe("swiss"),
    thumb: { box: { ml: 1, size: 5, bg: "ink" }, on: { checked: { bg: "paperWhite", translateX: 18 } }, focusRing: false },
  };
}
