"use client";
import { fieldErrorText } from "@bauhaus/core";
import type { RadioGroupOwnProps, RadioOption } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useRadio, useRadioGroup, VisuallyHidden } from "react-aria";
import { useRadioGroupState, type RadioGroupState } from "react-stately";
import { useControlledState } from "react-stately/useControlledState";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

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
  value: valueProp,
  defaultValue,
  onChange,
  className,
  ref,
  classes,
  ...rest
}: RadioGroupBaseProps) {
  const optionsRef = useRef<HTMLDivElement>(null);
  // The value is held here so the required rule can read it before react-stately computes validation.
  const [value, setValue] = useControlledState<string | null>(valueProp, defaultValue ?? null, (v) => {
    if (v !== null) onChange?.(v);
  });
  const required = useRequired({ ref: optionsRef, value, isRequired: rest.isRequired, isDisabled: rest.isDisabled, isReadOnly: rest.isReadOnly, isInvalid: rest.isInvalid, validate: rest.validate });
  const props = {
    ...rest,
    value,
    onChange: setValue,
    isInvalid: required.isInvalid,
    // Fires once focus leaves the whole group, not when it moves between options.
    onBlur: required.reveal,
    label,
    description,
    errorMessage,
    orientation,
    validationBehavior,
  };
  const state = useRadioGroupState(props);
  const group = useRadioGroup(props, state);
  const validation = required.resolve(group);
  const { isInvalid } = validation;
  const message = fieldErrorText(errorMessage, validation);
  // The data attributes below are what the class literals (`group-data-[orientation=horizontal]:`) read.
  return (
    <div
      {...group.radioGroupProps}
      ref={ref}
      className={cn(classes.root, className)}
      data-orientation={orientation}
      data-disabled={state.isDisabled || undefined}
      data-invalid={isInvalid || undefined}
      aria-invalid={isInvalid || undefined}
      data-readonly={state.isReadOnly || undefined}
      data-required={state.isRequired || undefined}
    >
      <FieldLabel elementType="span" classes={classes} hideLabel={hideLabel} isRequired={rest.isRequired} labelProps={group.labelProps}>
        {label}
      </FieldLabel>
      <div ref={optionsRef} className={classes.options}>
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
