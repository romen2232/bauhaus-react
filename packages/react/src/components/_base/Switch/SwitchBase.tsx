"use client";
import { fieldErrorText } from "@bauhaus/core";
import type { SwitchOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useId, useSwitch, VisuallyHidden } from "react-aria";
import { useToggleState } from "react-stately";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, isEmpty, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

export type SwitchBaseClasses = FieldClassSet & { button: string; track: string; thumb: string; optionLabel: string };

export type SwitchBaseProps = SwitchOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  classes: SwitchBaseClasses;
};

/** Internal: switch on react-aria hooks. One `<label>` wraps the hidden input, the track and the label text. */
export function SwitchBase({
  label,
  hideLabel,
  description,
  errorMessage,
  validationBehavior = "aria",
  className,
  ref,
  classes,
  ...rest
}: SwitchBaseProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const descriptionId = useId();
  const errorId = useId();
  const state = useToggleState({ isSelected: rest.isSelected, defaultSelected: rest.defaultSelected, onChange: rest.onChange, isReadOnly: rest.isReadOnly });
  const required = useRequired({ ref: inputRef, value: state.isSelected, isRequired: rest.isRequired, isDisabled: rest.isDisabled, isReadOnly: rest.isReadOnly, isInvalid: rest.isInvalid, validate: rest.validate });
  const field = useSwitch({ ...rest, isInvalid: required.isInvalid, onBlur: required.reveal, children: label, validationBehavior }, state, inputRef);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing();
  const { isDisabled, isSelected } = field;
  const validation = required.resolve(field);
  const { isInvalid } = validation;
  const message = fieldErrorText(errorMessage, validation);
  const describedBy = [!isEmpty(description) && descriptionId, isInvalid && errorId].filter(Boolean).join(" ") || undefined;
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
        <span aria-hidden="true" data-checked={isSelected || undefined} className={classes.track}>
          <span data-checked={isSelected || undefined} className={classes.thumb} />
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
