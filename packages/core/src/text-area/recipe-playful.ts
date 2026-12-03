import { textFieldPlayfulRecipe } from "../text-field/recipe-playful.ts";
import { toTextArea } from "./derive.ts";
import type { TextAreaRecipe } from "./types.ts";

/** Playful multi-line text field: its text field's look, growing with its rows. */
export function textAreaPlayfulRecipe(): TextAreaRecipe {
  return toTextArea(textFieldPlayfulRecipe());
}
