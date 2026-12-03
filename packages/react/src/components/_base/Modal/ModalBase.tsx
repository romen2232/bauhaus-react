"use client";
import { MODAL_MAX_W, renderSlot, scrimCloses, useOverlay } from "@bauhaus/core";
import type { ModalOwnProps, ModalRenderApi, ModalSize, ModalSlot } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cloneElement, useRef, type ReactElement, type Ref, type RefObject } from "react";
import { DismissButton, mergeProps, mergeRefs, Overlay, useDialog, useModalOverlay, useOverlayTrigger, usePress } from "react-aria";
// Private path: exact `react-aria` pin required (package.json); a caret range could move or rename it. Enforced by `pnpm lint:pins`.
import { useEnterAnimation, useExitAnimation } from "react-aria/private/utils/animation";
import { cn } from "../../../lib/cn.js";

export type { ModalRenderApi, ModalSize, ModalSlot };

export type ModalBaseClasses = {
  overlay: string;
  modal: string;
  header: string;
  title: string;
  body: string;
  footer: string;
};

export type ModalBaseProps = ModalOwnProps & {
  /** Merged last into the dialog panel. */
  className?: string;
  /** The dialog panel. */
  ref?: Ref<HTMLDivElement>;
  classes: ModalBaseClasses;
};

const maxWidth = (size: ModalSize) => toClassName({ box: { maxW: MODAL_MAX_W[size] }, focusRing: false });

/** A trigger is inert when it is natively `disabled` or carries `aria-disabled` (a disabled link skin). */
const isTriggerDisabled = (trigger: ReactElement): boolean => {
  const p = trigger.props as { disabled?: boolean; "aria-disabled"?: boolean | "true" | "false" };
  return Boolean(p.disabled) || p["aria-disabled"] === true || p["aria-disabled"] === "true";
};

const flag = (on: boolean) => (on ? "" : undefined);

// react-aria bundles its own react-stately, so its state types are a separate declaration of the same shape.
type AriaOverlayState = Parameters<typeof useOverlayTrigger>[1];

/** The trigger element with the dialog's press, `aria-haspopup`, `aria-expanded` and `aria-controls` merged in. */
function Trigger({ trigger, state }: { trigger: ReactElement; state: ReturnType<typeof useOverlay> }) {
  const ref = useRef<HTMLElement>(null);
  const { triggerProps } = useOverlayTrigger({ type: "dialog" }, state as unknown as AriaOverlayState, ref);
  const { onPress, ...aria } = triggerProps;
  const { pressProps } = usePress({ onPress, isDisabled: isTriggerDisabled(trigger), ref });
  return cloneElement(trigger as ReactElement<Record<string, unknown>>, { ...mergeProps(trigger.props as Record<string, unknown>, aria, pressProps), ref: mergeRefs((trigger.props as { ref?: React.Ref<HTMLElement> }).ref, ref) });
}

type PanelProps = Pick<ModalBaseProps, "title" | "children" | "footer" | "role" | "aria-describedby" | "size" | "className" | "ref" | "classes"> & {
  state: ReturnType<typeof useOverlay>;
  dismissable: boolean;
  underlayRef: RefObject<HTMLDivElement | null>;
  isExiting: boolean;
};

function Panel({ state, dismissable, underlayRef, isExiting, title, children, footer, role = "dialog", "aria-describedby": describedBy, size = "md", className, ref, classes }: PanelProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const { modalProps, underlayProps } = useModalOverlay(
    { isDismissable: dismissable, isKeyboardDismissDisabled: false },
    state as unknown as Parameters<typeof useModalOverlay>[1],
    modalRef,
  );
  const { dialogProps, titleProps } = useDialog({ role, "aria-describedby": describedBy }, dialogRef);
  const isEntering = useEnterAnimation(underlayRef);
  const api: ModalRenderApi = { close: state.close };
  // The data attributes below are what the `motion-safe:data-[entering]:` and `data-[exiting]:` class literals read.
  const motion = { "data-entering": flag(isEntering), "data-exiting": flag(isExiting) };
  return (
    <Overlay isExiting={isExiting} shouldContainFocus>
      <div
        {...underlayProps}
        ref={underlayRef}
        className={cn("fixed inset-0 z-50 flex items-center justify-center p-4", classes.overlay)}
        {...motion}
      >
        <div
          {...modalProps}
          ref={(node) => {
            modalRef.current = node;
            if (typeof ref === "function") ref(node);
            else if (ref) (ref as RefObject<HTMLDivElement | null>).current = node;
          }}
          className={cn("flex max-h-full w-full flex-col", maxWidth(size), classes.modal, className)}
          {...motion}
        >
          {dismissable ? <DismissButton onDismiss={state.close} /> : null}
          <section {...dialogProps} ref={dialogRef} className="flex min-h-0 flex-1 flex-col outline-none">
            <div className={cn("shrink-0", classes.header)}>
              <h2 {...titleProps} className={classes.title}>
                {title}
              </h2>
            </div>
            <div tabIndex={0} className={cn("min-h-0 flex-1 overflow-y-auto", classes.body)}>
              {renderSlot(children, api)}
            </div>
            {footer !== undefined && <div className={cn("shrink-0", classes.footer)}>{renderSlot(footer, api)}</div>}
          </section>
        </div>
      </div>
    </Overlay>
  );
}

/**
 * Internal: modal dialog on React Aria hooks. Focus is trapped while open (`Overlay` contains and restores it),
 * `Esc` always closes it and focus returns to the trigger. The body scrolls while header and footer stay put.
 * The panel stays mounted through its exit animation.
 */
export function ModalBase({ trigger, isOpen, defaultOpen, onOpenChange, isDismissable = true, role = "dialog", ...rest }: ModalBaseProps) {
  const state = useOverlay({ isOpen, defaultOpen, onOpenChange });
  const underlayRef = useRef<HTMLDivElement>(null);
  const isExiting = useExitAnimation(underlayRef, state.isOpen);
  return (
    <>
      {trigger ? <Trigger trigger={trigger} state={state} /> : null}
      {state.isOpen || isExiting ? (
        <Panel state={state} dismissable={scrimCloses(role, isDismissable)} underlayRef={underlayRef} isExiting={isExiting} role={role} {...rest} />
      ) : null}
    </>
  );
}
