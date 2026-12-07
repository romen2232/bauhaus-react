"use client";
import { useDateStrip } from "@bauhaus/core";
import type { DateStripOwnProps, StripDay } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, useFocusRing, useHover, useRadio, useRadioGroup, VisuallyHidden } from "react-aria";
import type { RadioGroupState } from "react-stately/useRadioGroupState";
import { cn } from "../../../lib/cn.js";

export type DateStripBaseClasses = { root: string; day: string; weekday: string; number: string };

export type DateStripBaseProps = DateStripOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The radio group element. */
  ref?: Ref<HTMLDivElement>;
  /** Style selection with the `data-[selected]:` attribute in `day`. */
  classes: DateStripBaseClasses;
};

const flag = (on: boolean) => (on ? "" : undefined);

function Day({ day, state, classes }: { day: StripDay; state: RadioGroupState; classes: DateStripBaseClasses }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const { inputProps, labelProps, isSelected, isDisabled, isPressed } = useRadio(
    { value: day.iso, isDisabled: day.isDisabled, "aria-label": day.fullLabel, children: null },
    state,
    inputRef,
  );
  const { hoverProps, isHovered } = useHover({ isDisabled });
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <label
      {...mergeProps(labelProps, hoverProps)}
      className={classes.day}
      data-selected={flag(isSelected)}
      data-disabled={flag(isDisabled)}
      data-hovered={flag(isHovered)}
      data-pressed={flag(isPressed)}
      data-focus-visible={flag(isFocusVisible)}
    >
      <VisuallyHidden elementType="span">
        <input {...mergeProps(inputProps, focusProps)} ref={inputRef} />
      </VisuallyHidden>
      <span className={classes.weekday}>{day.weekday}</span>
      <span className={classes.number}>{day.day}</span>
    </label>
  );
}

/**
 * Internal: single-select strip of consecutive days on React Aria's radio group hooks
 * (arrow-key navigation). Each day shows a short weekday and day number; its
 * accessible name is the full date.
 */
export function DateStripBase({ className, ref, classes, ...own }: DateStripBaseProps) {
  const { days, state } = useDateStrip(own);
  const { radioGroupProps } = useRadioGroup({ "aria-label": own.label, orientation: "horizontal" }, state);
  return (
    <div {...radioGroupProps} ref={ref} className={cn(classes.root, className)}>
      {days.map((day) => (
        <Day key={day.iso} day={day} state={state} classes={classes} />
      ))}
    </div>
  );
}
