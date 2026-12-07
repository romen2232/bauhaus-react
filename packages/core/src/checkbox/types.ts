import type { FieldSlotRecipes } from "../field/types.ts";
import type { Recipe } from "../recipe/types.ts";
import type { ToggleOwnProps } from "../toggle/types.ts";

export type CheckboxOwnProps = ToggleOwnProps & {
  /**
   * Shows a dash and is announced as "mixed". It does not change `isSelected`, which a press still toggles.
   * @default false
   */
  isIndeterminate?: boolean;
};

/** What a checkbox recipe returns. */
export type CheckboxRecipe = FieldSlotRecipes & Recipe<"button" | "box" | "indicator" | "optionLabel">;
