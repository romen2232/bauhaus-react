import { textFieldPartsRecipe } from "../field/parts.ts";
import type { TextFieldRecipe } from "./types.ts";

/** Swiss text field: a bottom rule only; invalid turns the rule to the accent. */
export function textFieldSwissRecipe(): TextFieldRecipe {
  return {
    ...textFieldPartsRecipe("swiss"),
    control: { box: {}, focusRing: false },
    input: {
      box: {
        h: 11,
        w: "full",
        radius: "none",
        border: { width: 1, color: "ink" },
        borderSide: "bottom",
        bg: "transparent",
        px: 0,
        font: "grotesk",
        text: "base",
        weight: "normal",
        fg: "ink",
      },
      on: {
        placeholder: { fg: "mutedText" },
        focused: { outline: { width: 2, color: "ink" } },
        invalid: { border: { width: 1, color: "accent" } },
        disabled: { opacity: 50 },
      },
      motion: "colors",
      focusRing: false,
    },
  };
}
