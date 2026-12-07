"use client";
import type { TextFieldOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useTextField } from "react-aria";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";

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
  className,
  ref,
  classes,
  ...rest
}: TextFieldBaseProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const field = useTextField({ ...rest, label, description, errorMessage, type, placeholder, validationBehavior }, inputRef);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing({ isTextInput: true });
  const { isInvalid, validationErrors, validationDetails } = field;
  const message = typeof errorMessage === "function" ? errorMessage({ isInvalid, validationErrors, validationDetails }) : (errorMessage ?? validationErrors.join(" "));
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
