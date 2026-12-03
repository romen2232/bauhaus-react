import { textFieldSoftRecipe } from "../text-field/recipe-soft.ts";
import { toTextArea } from "./derive.ts";
import type { TextAreaRecipe } from "./types.ts";

/** Soft multi-line text field: its text field's look, growing with its rows. */
export function textAreaSoftRecipe(): TextAreaRecipe {
  return toTextArea(textFieldSoftRecipe(), "soft");
}
