import type { ReactNode } from "react";
import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe } from "../recipe/types.ts";

export type RadioOption = { value: string; label: ReactNode; isDisabled?: boolean };

export type RadioGroupOwnProps = FieldCommonProps & {
  options: RadioOption[];
  value?: string;
  defaultValue?: string;
  onChange?: (value: string) => void;
  orientation?: "vertical" | "horizontal";
  isReadOnly?: boolean;
  validate?: (value: string | null) => ValidationError | true | null | undefined;
};

/** What a radio group recipe returns. */
export type RadioGroupRecipe = FieldSlotRecipes & Recipe<"options" | "radio" | "circle" | "dot" | "optionLabel">;
