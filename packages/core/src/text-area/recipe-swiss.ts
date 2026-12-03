import { textFieldSwissRecipe } from "../text-field/recipe-swiss.ts";
import { toTextArea } from "./derive.ts";
import type { TextAreaRecipe } from "./types.ts";

/** Swiss multi-line text field: its text field's look, growing with its rows. */
export function textAreaSwissRecipe(): TextAreaRecipe {
  return toTextArea(textFieldSwissRecipe());
}
