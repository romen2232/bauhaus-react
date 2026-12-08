import { createElement, type ReactNode } from "react";
import { Item } from "react-stately/Item";
import { useControlledState } from "react-stately/useControlledState";
import { useSelectState, type SelectState } from "react-stately/useSelectState";
import { fieldErrorText, resolveFieldValidation, useRequiredField } from "../field/required.ts";
import type { FieldCommonProps, ValidationResult } from "../field/types.ts";
import type { SelectItem, SelectOwnProps } from "./types.ts";

type Options = Pick<
  SelectOwnProps,
  "items" | "selectedKey" | "defaultSelectedKey" | "onSelectionChange" | "isDisabled" | "isInvalid" | "isRequired" | "validate" | "name" | "validationBehavior"
>;

const key = (k: unknown) => (k === null || k === undefined ? null : String(k));

/**
 * The selection and open state of a select plus its live validation. A thin wrapper over `useSelectState`
 * that builds the collection from `items`. A `selectedKey` that matches no item reads as no selection.
 * A required select with no choice turns invalid when its list closes without one, or when the app sets `isInvalid`.
 */
export function useSelectField(o: Options): {
  state: SelectState<SelectItem>;
  select: (id: string) => void;
  selectedItem: SelectItem | null;
  isPlaceholder: boolean;
  isInvalid: boolean;
  validation: ValidationResult;
  errorText: (m: FieldCommonProps["errorMessage"]) => ReactNode;
  reveal: () => void;
  reset: () => void;
} {
  // The key is held here so the required rule can read it before react-stately computes validation.
  const [selectedKey, setSelectedKey] = useControlledState<string | null>(o.selectedKey === undefined ? undefined : key(o.selectedKey), key(o.defaultSelectedKey));
  const isEmpty = !o.items.some((i) => i.id === selectedKey);
  const required = useRequiredField({ isRequired: o.isRequired, isDisabled: o.isDisabled, isInvalid: o.isInvalid, isEmpty });
  const state = useSelectState<SelectItem>({
    items: o.items,
    children: (item) => createElement(Item<SelectItem>, { key: item.id, textValue: item.label, children: item.label }),
    selectedKey,
    onSelectionChange: (k) => {
      setSelectedKey(key(k));
      o.onSelectionChange?.(key(k));
    },
    onOpenChange: (isOpen) => {
      if (!isOpen) required.reveal();
    },
    disabledKeys: o.items.filter((i) => i.isDisabled).map((i) => i.id),
    isDisabled: o.isDisabled,
    isInvalid: required.isInvalid,
    isRequired: o.isRequired,
    // Without this react-stately never opens an empty select, so the "No options" state would be unreachable.
    allowsEmptyCollection: true,
    validate: o.validate ? (k) => o.validate?.(key(k)) : undefined,
    validationBehavior: o.validationBehavior ?? "aria",
  });
  const validation = resolveFieldValidation({ validation: state.displayValidation, value: selectedKey, validate: o.validate, isRequired: o.isRequired, isEmpty });
  const selectedItem = state.selectedItem === null ? null : (o.items.find((i) => i.id === String(state.selectedItem?.key)) ?? null);
  const errorText = (m: FieldCommonProps["errorMessage"]): ReactNode => fieldErrorText(m, validation);
  /** Picks an item the way a press on it does: ignores a disabled one, reports the key and closes the list. */
  const select = (id: string) => {
    if (!state.disabledKeys.has(id)) state.selectionManager.select(id);
  };
  return { state, select, selectedItem, isPlaceholder: selectedItem === null, isInvalid: validation.isInvalid, validation, errorText, reveal: required.reveal, reset: required.reset };
}
