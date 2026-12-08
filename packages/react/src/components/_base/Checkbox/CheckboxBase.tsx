"use client";
import { CHECKBOX_GLYPH, fieldErrorText } from "@bauhaus/core";
import type { CheckboxOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useCheckbox, useFocusRing, useId, VisuallyHidden } from "react-aria";
import { useToggleState } from "react-stately";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, isEmpty, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

export type CheckboxBaseClasses = FieldClassSet & { button: string; box: string; indicator: string; optionLabel: string };

export type CheckboxBaseProps = CheckboxOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  classes: CheckboxBaseClasses;
};

/** Internal: checkbox on react-aria hooks. One `<label>` wraps the hidden input, the box and the label text. */
export function CheckboxBase({
  label,
  hideLabel,
  description,
  errorMessage,
  validationBehavior = "aria",
  className,
  ref,
  classes,
  ...rest
}: CheckboxBaseProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const descriptionId = useId();
  const errorId = useId();
  const state = useToggleState({ isSelected: rest.isSelected, defaultSelected: rest.defaultSelected, onChange: rest.onChange, isReadOnly: rest.isReadOnly });
  const required = useRequired({ ref: inputRef, value: state.isSelected, isRequired: rest.isRequired, isDisabled: rest.isDisabled, isReadOnly: rest.isReadOnly, isInvalid: rest.isInvalid, validate: rest.validate });
  const field = useCheckbox({ ...rest, isInvalid: required.isInvalid, onBlur: required.reveal, children: label, validationBehavior }, state, inputRef);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing();
  const { isDisabled, isSelected } = field;
  const validation = required.resolve(field);
  const { isInvalid } = validation;
  const message = fieldErrorText(errorMessage, validation);
  const describedBy = [!isEmpty(description) && descriptionId, isInvalid && errorId].filter(Boolean).join(" ") || undefined;
  const isIndeterminate = rest.isIndeterminate === true;
  const on = isSelected || isIndeterminate;
  // The data attributes below are what the class literals (`data-[checked]:`, `group-data-[focus-visible]:`) read.
  return (
    <div
      ref={ref}
      className={cn(classes.root, className)}
      data-disabled={isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={rest.isReadOnly || undefined}
      data-required={rest.isRequired || undefined}
    >
      <label
        {...field.labelProps}
        className={classes.button}
        data-selected={isSelected || undefined}
        data-disabled={isDisabled || undefined}
        data-invalid={isInvalid || undefined}
        data-focused={isFocused || undefined}
        data-focus-visible={isFocusVisible || undefined}
      >
        <VisuallyHidden elementType="span">
          <input {...mergeProps(field.inputProps, focusProps)} ref={inputRef} aria-describedby={describedBy} aria-invalid={isInvalid || undefined} />
        </VisuallyHidden>
        <span aria-hidden="true" data-checked={on || undefined} className={classes.box}>
          <span className={classes.indicator}>{isIndeterminate ? CHECKBOX_GLYPH.indeterminate : isSelected ? CHECKBOX_GLYPH.selected : null}</span>
        </span>
        <FieldLabel elementType="span" classes={{ label: classes.optionLabel, required: classes.required }} hideLabel={hideLabel} isRequired={rest.isRequired}>
          {label}
        </FieldLabel>
      </label>
      <FieldDescription classes={classes} descriptionProps={{ id: descriptionId }}>
        {description}
      </FieldDescription>
      <FieldMessage classes={classes} errorMessageProps={{ id: errorId }} isInvalid={isInvalid}>
        {message}
      </FieldMessage>
    </div>
  );
}
