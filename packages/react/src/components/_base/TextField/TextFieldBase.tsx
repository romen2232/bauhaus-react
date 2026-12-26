"use client";
import { fieldErrorText, useTextValue } from "@bauhaus/core";
import type { TextFieldOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useTextField } from "react-aria";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

export type TextFieldBaseClasses = FieldClassSet & { control: string; input: string };

export type TextFieldBaseProps = TextFieldOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  classes: TextFieldBaseClasses;
};

/** Internal: single-line text input on react-aria hooks (label, description and error are linked). */
export function TextFieldBase({
  label,
  hideLabel,
  description,
  errorMessage,
  type = "text",
  placeholder,
  validationBehavior = "aria",
  value: valueProp,
  defaultValue,
  onChange,
  onBlur,
  onSubmit,
  className,
  ref,
  classes,
  ...rest
}: TextFieldBaseProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  // The text is held here so the required rule can read it before react-aria computes validation.
  const [value, setValue] = useTextValue({ value: valueProp, defaultValue, onChange });
  const required = useRequired({ ref: inputRef, value, isRequired: rest.isRequired, isDisabled: rest.isDisabled, isReadOnly: rest.isReadOnly, isInvalid: rest.isInvalid, validate: rest.validate });
  const field = useTextField(
    { ...rest, value, onChange: setValue, isInvalid: required.isInvalid, onBlur: () => {
        required.reveal();
        onBlur?.();
      },
      onKeyDown: (event) => {
        // react-aria stops every key here unless told otherwise; parents still need Escape, Enter and shortcuts.
        event.continuePropagation();
        // Enter while composing (an IME candidate) picks the candidate; it does not submit.
        if (event.key === "Enter" && !event.nativeEvent.isComposing) onSubmit?.(value);
      }, label, description, errorMessage, type, placeholder, validationBehavior },
    inputRef,
  );
  const { isFocused, isFocusVisible, focusProps } = useFocusRing({ isTextInput: true });
  const validation = required.resolve(field);
  const { isInvalid } = validation;
  const message = fieldErrorText(errorMessage, validation);
  // The data attributes below are what the class literals (`data-[focused]:`, `group-data-[invalid]:`) read.
  return (
    <div
      ref={ref}
      className={cn(classes.root, className)}
      data-disabled={rest.isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={rest.isReadOnly || undefined}
      data-required={rest.isRequired || undefined}
    >
      <FieldLabel classes={classes} hideLabel={hideLabel} isRequired={rest.isRequired} labelProps={field.labelProps}>
        {label}
      </FieldLabel>
      <div className={classes.control}>
        <input
          {...mergeProps(field.inputProps, focusProps)}
          ref={inputRef}
          className={classes.input}
          data-focused={isFocused || undefined}
          data-focus-visible={isFocusVisible || undefined}
          data-disabled={rest.isDisabled || undefined}
          data-invalid={isInvalid || undefined}
          // react-aria keeps a browser valueMissing until the next change event; the resolved state is current.
          aria-invalid={isInvalid || undefined}
        />
      </div>
      <FieldDescription classes={classes} descriptionProps={field.descriptionProps}>
        {description}
      </FieldDescription>
      <FieldMessage classes={classes} errorMessageProps={field.errorMessageProps} isInvalid={isInvalid}>
        {message}
      </FieldMessage>
    </div>
  );
}
