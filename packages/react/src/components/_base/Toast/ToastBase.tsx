"use client";
import { getQueue, toast, TOAST_CLOSE_GLYPH, TOAST_REGION_LABEL } from "@bauhaus/core";
import type { ToastContentValue, ToastPlacement, ToastRegionOwnProps } from "@bauhaus/core";
import { useRef, type ReactElement, type Ref } from "react";
import { mergeProps, useButton, useFocusRing, useToast, useToastRegion } from "react-aria";
import { useToastQueue, type QueuedToast, type ToastState } from "react-stately/useToastState";
import { cn } from "../../../lib/cn.js";

export type { ToastPlacement };

export type ToastBaseClasses = {
  region: string;
  list: string;
  toast: (content: ToastContentValue) => string;
  /** When present, renders an `aria-hidden` span before the text. */
  marker?: (content: ToastContentValue) => string;
  content: string;
  title: string;
  description: string;
  action: string;
  /** Wraps the action and close buttons; not rendered when a toast has neither. */
  controls: string;
  close: string;
};

export type ToastBaseProps = ToastRegionOwnProps & {
  /** Extra classes for the root element, merged after the look's own so conflicting Tailwind utilities win. */
  className?: string;
  /** The region element. */
  ref?: Ref<HTMLDivElement>;
  classes: ToastBaseClasses;
};

const PLACEMENT_CLASSES: Record<ToastPlacement, string> = {
  "bottom-end": "bottom-0 end-0 items-end",
  bottom: "bottom-0 inset-x-0 items-center",
  "top-end": "top-0 end-0 items-end",
  top: "top-0 inset-x-0 items-center",
};

// react-aria bundles its own react-stately, so its state types are a separate declaration of the same shape.
type AriaToastState = Parameters<typeof useToastRegion>[1];

const flag = (on: boolean) => (on ? "" : undefined);

/** A `useButton` button with the `data-focus-visible` attribute the focus-ring literals read. */
function PressButton({ onPress, className, label, children }: { onPress: () => void; className: string; label?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLButtonElement>(null);
  const { buttonProps } = useButton({ onPress, "aria-label": label }, ref);
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <button {...mergeProps(buttonProps, focusProps)} ref={ref} className={className} data-focus-visible={flag(isFocusVisible)}>
      {children}
    </button>
  );
}

function ToastItem({ item, state, classes }: { item: QueuedToast<ToastContentValue>; state: ToastState<ToastContentValue>; classes: ToastBaseClasses }) {
  const ref = useRef<HTMLDivElement>(null);
  const { toastProps, contentProps, titleProps, descriptionProps, closeButtonProps } = useToast({ toast: item as unknown as Parameters<typeof useToast>[0]["toast"] }, state as unknown as AriaToastState, ref);
  const content = item.content;
  return (
    <li>
      <div {...toastProps} ref={ref} className={classes.toast(content)}>
        {classes.marker && <span aria-hidden="true" className={classes.marker(content)} />}
        <div {...contentProps} className={classes.content}>
          <span {...titleProps} className={classes.title}>
            {content.title}
          </span>
          {content.description !== undefined && (
            <span {...descriptionProps} className={classes.description}>
              {content.description}
            </span>
          )}
        </div>
        {(content.action || content.dismissible !== false) && (
          <div className={classes.controls}>
            {content.action && (
              <PressButton
                className={classes.action}
                onPress={() => {
                  try {
                    content.action?.onAction();
                  } finally {
                    state.close(item.key);
                  }
                }}
              >
                {content.action.label}
              </PressButton>
            )}
            {content.dismissible !== false && (
              <PressButton className={classes.close} onPress={() => state.close(item.key)} label={closeButtonProps["aria-label"]}>
                <span aria-hidden="true">{TOAST_CLOSE_GLYPH}</span>
              </PressButton>
            )}
          </div>
        )}
      </div>
    </li>
  );
}

/**
 * Internal: toast region on React Aria hooks over react-stately's toast queue. It renders nothing while the
 * queue is empty, shows at most 3 toasts, and pauses auto-dismiss on hover and focus.
 * A toast's timer starts when the toast mounts, so a toast added before the region exists
 * starts counting once it appears.
 */
export function ToastBase({ queue = toast, placement = "bottom-end", "aria-label": ariaLabel = TOAST_REGION_LABEL, className, ref, classes }: ToastBaseProps): ReactElement | null {
  const state = useToastQueue(getQueue(queue));
  const own = useRef<HTMLDivElement>(null);
  const { regionProps } = useToastRegion({ "aria-label": ariaLabel }, state as unknown as AriaToastState, own);
  if (state.visibleToasts.length === 0) return null;
  return (
    <div
      {...regionProps}
      ref={(node) => {
        own.current = node;
        if (typeof ref === "function") ref(node);
        else if (ref) (ref as { current: HTMLDivElement | null }).current = node;
      }}
      className={cn("fixed z-50 flex flex-col gap-3 p-4 outline-none", PLACEMENT_CLASSES[placement], classes.region, className)}
    >
      <ol className={cn("flex flex-col gap-3", classes.list)}>
        {state.visibleToasts.map((item) => (
          <ToastItem key={item.key} item={item} state={state} classes={classes} />
        ))}
      </ol>
    </div>
  );
}
