"use client";
import { fieldErrorText, SELECT_CHEVRON, SELECT_EMPTY_TEXT, SELECT_PLACEHOLDER } from "@bauhaus/core";
import type { SelectItem, SelectOwnProps } from "@bauhaus/core";
import { useLayoutEffect, useRef, useState, type Key, type Ref } from "react";
import {
  DismissButton,
  FocusScope,
  HiddenSelect,
  mergeProps,
  Overlay,
  useButton,
  useFocusRing,
  useListBox,
  useObjectRef,
  useOption,
  usePopover,
  useSelect,
} from "react-aria";
// Private path: exact `react-aria` pin required (package.json); a caret range could move or rename it. Enforced by `pnpm lint:pins`.
import { useEnterAnimation, useExitAnimation } from "react-aria/private/utils/animation";
import { Item, useSelectState, type Node, type SelectState } from "react-stately";
import { useControlledState } from "react-stately/useControlledState";
import { cn } from "../../../lib/cn.js";
import { FieldDescription, FieldLabel, FieldMessage, type FieldClassSet } from "../Field/FieldSlots.js";
import { useRequired } from "../Field/use-required.js";

export type SelectBaseClasses = FieldClassSet & {
  control: string;
  trigger: string;
  value: string;
  chevron: string;
  popover: string;
  listbox: string;
  option: string;
  check: string;
  empty: string;
};

export type SelectBaseItem = SelectItem;

export type SelectBaseProps = SelectOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The root element. */
  ref?: Ref<HTMLDivElement>;
  classes: SelectBaseClasses;
};

// react-aria pins its own react-stately (3.51); this package installs 3.52. The runtime APIs match, but
// TypeScript sees two SelectionManager classes, so the state is handed to react-aria through its own type.
type AriaListState = Parameters<typeof useListBox>[1];
type AriaSelectState = Parameters<typeof useSelect>[1];

type Popover = { state: SelectState<SelectItem>; triggerRef: React.RefObject<HTMLElement | null>; classes: SelectBaseClasses; labelledBy?: string; children: React.ReactNode };

/** Internal: the open list. It mirrors React Aria Components' popover: a dialog in a portal, faded in and out. */
function SelectPopover({ state, triggerRef, classes, labelledBy, children }: Popover) {
  const popoverRef = useRef<HTMLDivElement>(null);
  const isExiting = useExitAnimation(popoverRef, state.isOpen);
  if (!state.isOpen && !isExiting) return null;
  return (
    <PopoverInner state={state} triggerRef={triggerRef} popoverRef={popoverRef} isExiting={isExiting} classes={classes} labelledBy={labelledBy}>
      {children}
    </PopoverInner>
  );
}

function PopoverInner({ state, triggerRef, popoverRef, isExiting, classes, labelledBy, children }: Popover & { popoverRef: React.RefObject<HTMLDivElement | null>; isExiting: boolean }) {
  const { popoverProps, underlayProps, placement } = usePopover({ triggerRef, popoverRef, placement: "bottom start", offset: 8 }, state as unknown as Parameters<typeof usePopover>[1]);
  // The data attributes below are what the popover's `data-[entering]:` and `data-[exiting]:` class literals read.
  const isEntering = useEnterAnimation(popoverRef, !!placement);
  const [triggerWidth, setTriggerWidth] = useState<string>();
  useLayoutEffect(() => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const measure = () => setTriggerWidth(`${trigger.getBoundingClientRect().width}px`);
    measure();
    if (typeof ResizeObserver === "undefined") return;
    const observer = new ResizeObserver(measure);
    observer.observe(trigger);
    return () => observer.disconnect();
  }, [triggerRef]);
  return (
    <Overlay isExiting={isExiting} shouldContainFocus>
      {state.isOpen ? <div data-testid="underlay" {...underlayProps} style={{ position: "fixed", inset: 0 }} /> : null}
      <div style={{ display: "contents" }}>
        <div
          {...popoverProps}
          ref={popoverRef}
          style={{ ...popoverProps.style, "--trigger-width": triggerWidth } as React.CSSProperties}
          className={classes.popover}
          role="dialog"
          tabIndex={-1}
          aria-labelledby={labelledBy}
          data-trigger="Select"
          data-placement={placement ?? undefined}
          data-entering={isEntering || undefined}
          data-exiting={isExiting || undefined}
        >
          <DismissButton onDismiss={state.close} />
          {children}
          <DismissButton onDismiss={state.close} />
        </div>
      </div>
    </Overlay>
  );
}

function Option({ node, state, classes }: { node: Node<SelectItem>; state: SelectState<SelectItem>; classes: SelectBaseClasses }) {
  const ref = useRef<HTMLDivElement>(null);
  const { optionProps, isSelected, isDisabled, isFocused, isFocusVisible } = useOption({ key: node.key }, state as unknown as AriaListState, ref);
  // The data attributes below are what the class literals (`data-[focused]:`, `data-[selected]:`, `data-[disabled]:`) read.
  return (
    <div
      {...optionProps}
      ref={ref}
      className={classes.option}
      data-selected={isSelected || undefined}
      data-focused={isFocused || undefined}
      data-focus-visible={isFocusVisible || undefined}
      data-disabled={isDisabled || undefined}
    >
      <span>{node.rendered}</span>
      {isSelected ? (
        <span aria-hidden="true" className={classes.check}>
          ✓
        </span>
      ) : null}
    </div>
  );
}

function ListBox({ state, classes, ...props }: { state: SelectState<SelectItem>; classes: SelectBaseClasses } & Record<string, unknown>) {
  const ref = useRef<HTMLDivElement>(null);
  const { listBoxProps } = useListBox(props, state as unknown as AriaListState, ref);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing();
  const isEmpty = state.collection.size === 0;
  return (
    <FocusScope>
      <div
        {...mergeProps(listBoxProps, focusProps)}
        ref={ref}
        className={classes.listbox}
        data-empty={isEmpty || undefined}
        data-focused={isFocused || undefined}
        data-focus-visible={isFocusVisible || undefined}
      >
        {[...state.collection].map((node) => (
          <Option key={node.key} node={node} state={state} classes={classes} />
        ))}
        {isEmpty ? (
          <div role="option" style={{ display: "contents" }}>
            <div className={classes.empty}>{SELECT_EMPTY_TEXT}</div>
          </div>
        ) : null}
      </div>
    </FocusScope>
  );
}

/** Internal: select on react-aria hooks (label, description and error are linked to the trigger). */
export function SelectBase({
  label,
  hideLabel,
  description,
  errorMessage,
  items,
  selectedKey,
  defaultSelectedKey,
  onSelectionChange,
  placeholder = SELECT_PLACEHOLDER,
  validate,
  validationBehavior = "aria",
  className,
  ref,
  classes,
  ...rest
}: SelectBaseProps) {
  const triggerRef = useRef<HTMLButtonElement>(null);
  const rootRef = useObjectRef(ref);
  // The key is held here so the required rule can read it before react-stately computes validation.
  const [key, setKey] = useControlledState<string | null>(selectedKey, defaultSelectedKey ?? null);
  // A key that matches no item reads as no selection.
  const selectedItem = items.find((item) => item.id === key) ?? null;
  const required = useRequired({
    ref: rootRef,
    value: key,
    isEmpty: selectedItem === null,
    isRequired: rest.isRequired,
    isDisabled: rest.isDisabled,
    isInvalid: rest.isInvalid,
    validate,
  });
  const props = {
    ...rest,
    label,
    description,
    errorMessage,
    validationBehavior,
    items,
    children: (item: SelectItem) => <Item key={item.id}>{item.label}</Item>,
    selectedKey: key,
    defaultSelectedKey,
    onSelectionChange: (k: Key | null) => {
      const next = k === null ? null : String(k);
      setKey(next);
      onSelectionChange?.(next);
    },
    isInvalid: required.isInvalid,
    // react-aria skips the trigger's blur while the list is open; a blur into the trigger or the field is not leaving it.
    onBlur: (e: React.FocusEvent) => {
      const next = e.relatedTarget;
      if (next instanceof Node && (rootRef.current?.contains(next) || triggerRef.current === next)) return;
      required.reveal();
    },
    disabledKeys: items.filter((item) => item.isDisabled).map((item) => item.id),
    // Without this React Aria never opens an empty select, so the "No options" state would be unreachable.
    allowsEmptyCollection: true,
    validate: validate ? (k: Key | Key[] | null) => validate(k === null ? null : String(Array.isArray(k) ? k[0] : k)) : undefined,
  };
  const state = useSelectState<SelectItem>(props);
  const select = useSelect(props, state as unknown as AriaSelectState, triggerRef);
  const validation = required.resolve(select);
  const { isInvalid } = validation;
  const isPlaceholder = selectedItem === null;
  const { buttonProps } = useButton(select.triggerProps, triggerRef);
  const { isFocused, isFocusVisible, focusProps } = useFocusRing();
  const root = useFocusRing({ within: true });
  const message = fieldErrorText(errorMessage, validation);
  // The data attributes below are what the class literals (`data-[focused]:`, `data-[placeholder]:`, `group-data-[invalid]:`) read.
  return (
    <>
      {/* Not used: it keeps the markup RAC's hidden collection tree left here, which the characterization snapshots pin. */}
      <template />
      <div
        {...root.focusProps}
        ref={rootRef}
        className={cn(classes.root, className)}
        data-focused={state.isFocused || undefined}
        data-focus-visible={root.isFocusVisible || undefined}
        data-open={state.isOpen || undefined}
        data-disabled={rest.isDisabled || undefined}
        data-invalid={isInvalid || undefined}
        data-required={rest.isRequired || undefined}
      >
        <FieldLabel elementType="span" classes={classes} hideLabel={hideLabel} isRequired={rest.isRequired} labelProps={select.labelProps}>
          {label}
        </FieldLabel>
        <div className={classes.control}>
          <button
            {...mergeProps(buttonProps, focusProps)}
            ref={triggerRef}
            className={classes.trigger}
            data-focused={isFocused || undefined}
            data-focus-visible={isFocusVisible || undefined}
            data-disabled={rest.isDisabled || undefined}
          >
            <span {...select.valueProps} className={classes.value} data-placeholder={isPlaceholder || undefined}>
              {selectedItem ? <span>{selectedItem.label}</span> : placeholder}
            </span>
            <span aria-hidden="true" className={classes.chevron}>
              {SELECT_CHEVRON}
            </span>
          </button>
        </div>
        <FieldDescription classes={classes} descriptionProps={select.descriptionProps}>
          {description}
        </FieldDescription>
        <FieldMessage classes={classes} errorMessageProps={select.errorMessageProps} isInvalid={isInvalid}>
          {message}
        </FieldMessage>
        <SelectPopover state={state} triggerRef={triggerRef} classes={classes} labelledBy={select.menuProps["aria-labelledby"]}>
          <ListBox {...select.menuProps} state={state} classes={classes} />
        </SelectPopover>
        <HiddenSelect {...select.hiddenSelectProps} />
      </div>
    </>
  );
}
