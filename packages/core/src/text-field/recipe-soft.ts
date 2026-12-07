import { textFieldPartsRecipe } from "../field/parts.ts";
import type { TextFieldRecipe } from "./types.ts";

/** Soft text field: a sand pill with a 1px charcoal outline (WCAG 1.4.11). */
export function textFieldSoftRecipe(): TextFieldRecipe {
  return {
    ...textFieldPartsRecipe("soft"),
    control: { box: {}, focusRing: false },
    input: {
      box: { h: 11, w: "full", radius: "full", border: { width: 1, color: "charcoal" }, bg: "sand", px: 5, font: "body", text: "base", fg: "ink" },
      on: { placeholder: { fg: "charcoal", fgMix: "softPlaceholder" }, focused: { outline: { width: 2, color: "ink" } }, invalid: { ring: { width: 2, color: "red" } }, disabled: { opacity: 50 } },
      focusRing: false,
    },
  };
}
