import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe, SlotRecipe } from "../recipe/types.ts";

export type SelectItem = { id: string; label: string; isDisabled?: boolean };

export type SelectOwnProps = FieldCommonProps & {
  items: SelectItem[];
  /** Controlled key. A key that matches no item shows the placeholder. */
  selectedKey?: string | null;
  defaultSelectedKey?: string | null;
  onSelectionChange?: (key: string | null) => void;
  /** Shown while nothing is selected. Defaults to "Select an option". */
  placeholder?: string;
  validate?: (key: string | null) => ValidationError | true | null | undefined;
};

/** What a select recipe returns. `bar` is Playful's invalid marker, drawn by native (web uses a pseudo-element). */
export type SelectRecipe = FieldSlotRecipes &
  Recipe<"control" | "trigger" | "value" | "chevron" | "popover" | "listbox" | "option" | "check" | "empty"> & { bar?: SlotRecipe };
