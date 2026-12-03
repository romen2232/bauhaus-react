import type { TextFieldRecipe } from "../text-field/types.ts";
import type { TextAreaRecipe } from "./types.ts";

/** A text area is its text field's input that grows: no fixed height, a minimum of 4 rows and vertical padding. */
export function toTextArea(field: TextFieldRecipe, radius?: "soft"): TextAreaRecipe {
  const { input, ...rest } = field;
  const { h: _h, ...box } = input.box;
  return { ...rest, textarea: { ...input, box: { ...box, ...(radius ? { radius } : {}), minH: 24, py: 3 } } };
}
