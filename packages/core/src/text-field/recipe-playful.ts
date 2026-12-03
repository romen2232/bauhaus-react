import { textFieldPartsRecipe } from "../field/parts.ts";
import type { TextFieldRecipe } from "./types.ts";

/** Playful text field: ink-bordered white box; invalid draws a red bar at its left edge. */
export function textFieldPlayfulRecipe(): TextFieldRecipe {
  return {
    ...textFieldPartsRecipe("playful"),
    control: { box: { position: "relative" }, focusRing: false },
    bar: { box: { position: { absolute: { top: 0, bottom: 0, left: 0 } }, w: 1, bg: "red", hidden: true }, focusRing: false },
    input: {
      box: { h: 11, w: "full", radius: "none", border: { width: 2, color: "ink" }, bg: "paperWhite", px: 4, font: "body", text: "base", fg: "ink" },
      on: { placeholder: { fg: "mutedText" }, focused: { outline: { width: 2, color: "ink" } }, disabled: { opacity: 50 } },
      focusRing: false,
    },
  };
}
