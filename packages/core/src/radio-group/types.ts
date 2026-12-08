import type { ReactNode } from "react";
import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe } from "../recipe/types.ts";

export type RadioOption = {
  /** Value of the option, unique within the group. This is what `value`, `defaultValue` and `onChange` use. */
  value: string;
  /** Text shown beside the circle. */
  label: ReactNode;
  /**
   * Disables this option only.
   * @default false
   */
  isDisabled?: boolean;
};

export type RadioGroupOwnProps = FieldCommonProps & {
  /** The choices, in display order. Each is a `RadioOption`. */
  options: RadioOption[];
  /** Controlled selection: the `value` of the chosen option. Pair it with `onChange`. */
  value?: string;
  /** `value` of the option selected at first when uncontrolled. Without it nothing is selected. */
  defaultValue?: string;
  /** Called with the `value` of the option the user selects. */
  onChange?: (value: string) => void;
  /**
   * Whether options stack or sit in a row.
   * @default "vertical"
   */
  orientation?: "vertical" | "horizontal";
  /**
   * The value can be read and focused but not changed.
   * @default false
   */
  isReadOnly?: boolean;
  /** Custom check run on the selected `value`. It is not called while nothing is selected, so it cannot require a choice: use `isRequired` for that. Return an error message to mark the group invalid. */
  validate?: (value: string | null) => ValidationError | true | null | undefined;
};

/** What a radio group recipe returns. */
export type RadioGroupRecipe = FieldSlotRecipes & Recipe<"options" | "radio" | "circle" | "dot" | "optionLabel">;
