import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe, SlotRecipe } from "../recipe/types.ts";

export type SelectItem = {
  /** Unique key of the option. This is what `selectedKey` and `onSelectionChange` use. */
  id: string;
  /** Text shown in the list and, once chosen, on the trigger. */
  label: string;
  /**
   * The option is listed but cannot be chosen.
   * @default false
   */
  isDisabled?: boolean;
};

export type SelectOwnProps = FieldCommonProps & {
  /** The options, in list order. Each is a `SelectItem`. An empty array shows "No options" when opened. */
  items: SelectItem[];
  /** Controlled key. A key that matches no item shows the placeholder. */
  selectedKey?: string | null;
  /** `id` of the option selected at first when uncontrolled. Without it the placeholder shows. */
  defaultSelectedKey?: string | null;
  /** Called with the `id` of the option the user picks. */
  onSelectionChange?: (key: string | null) => void;
  /**
   * Shown while nothing is selected.
   * @default "Select an option"
   */
  placeholder?: string;
  /** Custom check run on the selected `id`. It is not called while nothing is selected, so it cannot require a choice: use `isRequired` for that. Return an error message to mark the field invalid. */
  validate?: (key: string | null) => ValidationError | true | null | undefined;
};

/** What a select recipe returns. `bar` is Playful's invalid marker, drawn by native (web uses a pseudo-element). */
export type SelectRecipe = FieldSlotRecipes &
  Recipe<"control" | "trigger" | "value" | "chevron" | "popover" | "listbox" | "option" | "check" | "empty"> & { bar?: SlotRecipe };
