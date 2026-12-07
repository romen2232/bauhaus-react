import type { FieldCommonProps, ValidationError } from "../field/types.ts";

/** Props Checkbox and Switch share. */
export type ToggleOwnProps = FieldCommonProps & {
  /** Controlled on/off state. Pair it with `onChange`. */
  isSelected?: boolean;
  /**
   * State at first when uncontrolled.
   * @default false
   */
  defaultSelected?: boolean;
  /** Called with the new state when the user toggles it. */
  onChange?: (isSelected: boolean) => void;
  /** Web: posted with `name` while selected. Native: accepted, no effect. */
  value?: string;
  /**
   * The value can be read and focused but not changed.
   * @default false
   */
  isReadOnly?: boolean;
  /** Custom check run on the selected state. Return an error message (or several) to mark the field invalid; `true` or nothing means valid. */
  validate?: (isSelected: boolean) => ValidationError | true | null | undefined;
};
