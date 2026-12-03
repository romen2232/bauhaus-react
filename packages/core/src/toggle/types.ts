import type { FieldCommonProps, ValidationError } from "../field/types.ts";

/** Props Checkbox and Switch share. */
export type ToggleOwnProps = FieldCommonProps & {
  isSelected?: boolean;
  defaultSelected?: boolean;
  onChange?: (isSelected: boolean) => void;
  /** Web: posted with `name` while selected. Native: accepted, no effect. */
  value?: string;
  isReadOnly?: boolean;
  validate?: (isSelected: boolean) => ValidationError | true | null | undefined;
};
