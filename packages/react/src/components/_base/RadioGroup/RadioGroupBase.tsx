"use client";
import type { RadioGroupOwnProps, RadioOption } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useRadio, useRadioGroup, VisuallyHidden } from "react-aria";
import { useRadioGroupState, type RadioGroupState } from "react-stately";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";

export type RadioGroupBaseClasses = FieldClassSet & {
  options: string;
  radio: string;
  circle: string;
  dot: string;
  optionLabel: string;
};

export type { RadioOption };

export type RadioGroupBaseProps = RadioGroupOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element (the radio group). */
  ref?: Ref<HTMLDivElement>;
  classes: RadioGroupBaseClasses;
};

/** Internal: one option. One `<label>` wraps the hidden input, the circle and the option text. */
function RadioItem({ option, state, classes }: { option: RadioOption; state: RadioGroupState; classes: RadioGroupBaseClasses }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { inputProps, labelProps, isSelected, isDisabled } = useRadio({ value: option.value, isDisabled: option.isDisabled, children: option.label }, state, inputRef);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing();
  // The data attributes below are what the class literals (`data-[checked]:`, `data-[disabled]:`, `group-data-[focus-visible]:`) read.
  return (
    <label
      {...labelProps}
      className={classes.radio}
      data-selected={isSelected || undefined}
      data-disabled={isDisabled || undefined}
      data-invalid={state.isInvalid || undefined}
      data-readonly={state.isReadOnly || undefined}
      data-focused={isFocused || undefined}
      data-focus-visible={isFocusVisible || undefined}
    >
      <VisuallyHidden elementType="span">
        <input {...mergeProps(inputProps, focusProps)} ref={inputRef} />
      </VisuallyHidden>
      <span aria-hidden="true" data-checked={isSelected || undefined} className={classes.circle}>
        <span data-checked={isSelected || undefined} className={classes.dot} />
      </span>
      <span className={classes.optionLabel}>{option.label}</span>
    </label>
  );
}

/** Internal: radio group on react-aria hooks (label, description and error are linked to the group). */
export function RadioGroupBase({
  label,
  hideLabel,
  description,
  errorMessage,
  options,
  orientation = "vertical",
  validationBehavior = "aria",
  className,
  ref,
  classes,
  ...rest
}: RadioGroupBaseProps) {
  const props = { ...rest, label, description, errorMessage, orientation, validationBehavior };
  const state = useRadioGroupState(props);
  const group = useRadioGroup(props, state);
  const { isInvalid, validationErrors, validationDetails } = group;
  const message = typeof errorMessage === "function" ? errorMessage({ isInvalid, validationErrors, validationDetails }) : (errorMessage ?? validationErrors.join(" "));
  // The data attributes below are what the class literals (`group-data-[orientation=horizontal]:`) read.
  return (
    <div
      {...group.radioGroupProps}
      ref={ref}
      className={cn(classes.root, className)}
      data-orientation={orientation}
      data-disabled={state.isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      data-readonly={state.isReadOnly || undefined}
      data-required={state.isRequired || undefined}
    >
      <FieldLabel elementType="span" classes={classes} hideLabel={hideLabel} isRequired={rest.isRequired} labelProps={group.labelProps}>
        {label}
      </FieldLabel>
      <div className={classes.options}>
        {options.map((option) => (
          <RadioItem key={option.value} option={option} state={state} classes={classes} />
        ))}
      </div>
      <FieldDescription classes={classes} descriptionProps={group.descriptionProps}>
        {description}
      </FieldDescription>
      <FieldMessage classes={classes} errorMessageProps={group.errorMessageProps} isInvalid={isInvalid}>
        {message}
      </FieldMessage>
    </div>
  );
}
