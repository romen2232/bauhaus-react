import type { FieldSlotRecipes } from "../field/types.ts";
import type { Recipe } from "../recipe/types.ts";
import type { ToggleOwnProps } from "../toggle/types.ts";

export type SwitchOwnProps = ToggleOwnProps;

/** What a switch recipe returns. */
export type SwitchRecipe = FieldSlotRecipes & Recipe<"button" | "track" | "thumb" | "optionLabel">;
