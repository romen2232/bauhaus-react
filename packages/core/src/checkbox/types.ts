import type { FieldSlotRecipes } from "../field/types.ts";
import type { Recipe } from "../recipe/types.ts";
import type { ToggleOwnProps } from "../toggle/types.ts";

export type CheckboxOwnProps = ToggleOwnProps & {
  /**
   * Shows a dash; it is visual and does not change `isSelected`.
   * @default false
   */
  isIndeterminate?: boolean;
};

/** What a checkbox recipe returns. */
export type CheckboxRecipe = FieldSlotRecipes & Recipe<"button" | "box" | "indicator" | "optionLabel">;
