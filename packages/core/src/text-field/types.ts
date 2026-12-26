import type { FieldCommonProps, FieldSlotRecipes, ValidationError } from "../field/types.ts";
import type { Recipe, SlotRecipe } from "../recipe/types.ts";

export type TextFieldType = "text" | "email" | "password" | "search" | "url" | "tel";

export type TextFieldOwnProps = FieldCommonProps & {
  /**
   * Kind of input: it picks the on-screen keyboard, browser checks and whether text is masked.
   * @default "text"
   */
  type?: TextFieldType;
  /** Controlled text. Pair it with `onChange`. */
  value?: string;
  /**
   * Text at first when uncontrolled.
   * @default ""
   */
  defaultValue?: string;
  /** Called with the new text on every edit. */
  onChange?: (v: string) => void;
  /** Hint shown while the field is empty. It is not a label. */
  placeholder?: string;
  /** Autofill hint, as in the HTML `autocomplete` attribute (`"email"`, `"current-password"`...). */
  autoComplete?: string;
  /**
   * The value can be read and focused but not changed.
   * @default false
   */
  isReadOnly?: boolean;
  /** Custom check run on the text. Return an error message (or several) to mark the field invalid; `true` or nothing means valid. */
  validate?: (v: string) => ValidationError | true | null | undefined;
  /** Called with the text when Enter (the keyboard's done key) is pressed. The field keeps focus. */
  onSubmit?: (value: string) => void;
  /** Called when the field loses focus. */
  onBlur?: () => void;
  /** Asks for a number keyboard without changing what the field accepts. */
  inputMode?: "numeric";
  /** Stops the keyboard from capitalising what is typed. */
  autoCapitalize?: "none";
};

/** What a text field recipe returns. `bar` is Playful's invalid marker, drawn by native (web uses a pseudo-element). */
export type TextFieldRecipe = FieldSlotRecipes & Recipe<"control" | "input"> & { bar?: SlotRecipe };
