import type { FieldSlotRecipes } from "../field/types.ts";
import type { Recipe, SlotRecipe } from "../recipe/types.ts";
import type { TextFieldOwnProps } from "../text-field/types.ts";

export type TextAreaOwnProps = Omit<TextFieldOwnProps, "type" | "onSubmit"> & {
  /**
   * Visible rows of text, which set the starting height.
   * @default 3
   */
  rows?: number;
};

/** What a text area recipe returns. `bar` is Playful's invalid marker, drawn by native. */
export type TextAreaRecipe = FieldSlotRecipes & Recipe<"control" | "textarea"> & { bar?: SlotRecipe };
