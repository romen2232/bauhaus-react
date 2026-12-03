import { toggleFieldPartsRecipe } from "../field/parts.ts";
import type { SwitchRecipe } from "./types.ts";

/** Swiss switch: a square hairline track that turns ink, with a square thumb that travels 18px. */
export function switchSwissRecipe(): SwitchRecipe {
  return {
    ...toggleFieldPartsRecipe("swiss"),
    button: { group: true, box: { layout: "row", align: "start", gap: 3 }, on: { disabled: { opacity: 50 } }, focusRing: false },
    track: {
      box: { mt: 0.5, layout: "row", align: "center", shrink0: true, h: 6, w: 11, radius: "none", border: { width: 1, color: "ink" }, bg: "transparent" },
      on: { checked: { bg: "ink" } },
      motion: "colors",
      focusRing: false,
    },
    thumb: { box: { ml: 1, size: 4, bg: "ink" }, on: { checked: { bg: "paperWhite", translateX: 18 } }, focusRing: false },
  };
}
