import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe, SlotRecipe } from "../recipe/types.ts";

export type TextFieldType = "text" | "email" | "password" | "search" | "url" | "tel";

export type TextFieldOwnProps = FieldCommonProps & {
  type?: TextFieldType;
  value?: string;
  defaultValue?: string;
  onChange?: (v: string) => void;
  placeholder?: string;
  autoComplete?: string;
  isReadOnly?: boolean;
  validate?: (v: string) => ValidationError | true | null | undefined;
};

/** What a text field recipe returns. `bar` is Playful's invalid marker, drawn by native (web uses a pseudo-element). */
export type TextFieldRecipe = FieldSlotRecipes & Recipe<"control" | "input"> & { bar?: SlotRecipe };
