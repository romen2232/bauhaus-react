"use client";
import type { TextAreaOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useTextField } from "react-aria";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";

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
  className,
  ref,
  classes,
  ...rest
}: TextAreaBaseProps) {
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const field = useTextField({ ...rest, label, description, errorMessage, placeholder, validationBehavior, inputElementType: "textarea" }, inputRef);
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
