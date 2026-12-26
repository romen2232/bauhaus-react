"use client";
import { fieldErrorText, useTextValue } from "@bauhaus/core";
import type { TextAreaOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useTextField } from "react-aria";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

export type TextAreaBaseClasses = FieldClassSet & { control: string; textarea: string };

export type TextAreaBaseProps = TextAreaOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  classes: TextAreaBaseClasses;
};

/** Internal: multi-line text input on react-aria hooks (label, description and error are linked). */
export function TextAreaBase({
  label,
  hideLabel,
  description,
  errorMessage,
  placeholder,
  rows = 3,
  validationBehavior = "aria",
  value: valueProp,
  defaultValue,
  onChange,
  onBlur,
  className,
  ref,
  classes,
  ...rest
}: TextAreaBaseProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  // The text is held here so the required rule can read it before react-aria computes validation.
  const [value, setValue] = useTextValue({ value: valueProp, defaultValue, onChange });
  const required = useRequired({ ref: inputRef, value, isRequired: rest.isRequired, isDisabled: rest.isDisabled, isReadOnly: rest.isReadOnly, isInvalid: rest.isInvalid, validate: rest.validate });
  const field = useTextField(
    {
      ...rest,
      value,
      onChange: setValue,
      isInvalid: required.isInvalid,
      onBlur: () => {
        required.reveal();
        onBlur?.();
      },
      label,
      description,
      errorMessage,
      placeholder,
      validationBehavior,
      inputElementType: "textarea",
    },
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
        <textarea
          {...mergeProps(field.inputProps, focusProps)}
          ref={inputRef}
          rows={rows}
          // cn() resolves conflicting utilities (e.g. h-11 then h-auto) so the textarea can grow.
          className={cn(classes.textarea)}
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
