"use client";
import { MENU_CLOSE_LABEL, useOverlay } from "@bauhaus/core";
import type { MenuLink, MenuOverlayOwnProps } from "@bauhaus/core";
import { useRef, type Ref } from "react";
import { mergeProps, Overlay, useButton, useDialog, useFocusRing, useModalOverlay, useOverlayTrigger } from "react-aria";
import { cn } from "../../../lib/cn.js";

export type { MenuLink };

export type MenuOverlayBaseClasses = {
  trigger: string;
  overlay: string;
  panel: string;
  close: string;
  list: string;
  item: string;
  link: string;
  secondary: string;
};

export type MenuOverlayBaseProps = MenuOverlayOwnProps & {
  /** Applied to the trigger: the overlay itself renders in a portal. */
  className?: string;
  /** The trigger button. */
  ref?: Ref<HTMLButtonElement>;
  classes: MenuOverlayBaseClasses;
};

// react-aria bundles its own react-stately, so its state types are a separate declaration of the same shape.
type AriaOverlayState = Parameters<typeof useOverlayTrigger>[1];

const flag = (on: boolean) => (on ? "" : undefined);

/** A button on `useButton`, with the `data-focus-visible` attribute the focus-ring literals read. */
function PressButton({ onPress, className, children, buttonRef, extra }: { onPress: () => void; className: string; children: string; buttonRef?: Ref<HTMLButtonElement>; extra?: object }) {
  const own = useRef<HTMLButtonElement>(null);
  const { buttonProps } = useButton({ onPress }, own);
  const { focusProps, isFocusVisible } = useFocusRing();
  return (
    <button
      {...mergeProps(buttonProps, focusProps, extra)}
      ref={(node) => {
        own.current = node;
        if (typeof buttonRef === "function") buttonRef(node);
        else if (buttonRef) (buttonRef as { current: HTMLButtonElement | null }).current = node;
      }}
      className={className}
      data-focus-visible={flag(isFocusVisible)}
    >
      {children}
    </button>
  );
}

function Menu({ state, title, links, secondary, classes }: Pick<MenuOverlayBaseProps, "title" | "links" | "secondary" | "classes"> & { state: ReturnType<typeof useOverlay> }) {
  const modalRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const { modalProps, underlayProps } = useModalOverlay({ isDismissable: false, isKeyboardDismissDisabled: false }, state as unknown as Parameters<typeof useModalOverlay>[1], modalRef);
  const { dialogProps, titleProps } = useDialog({ role: "dialog" }, dialogRef);
  return (
    <Overlay shouldContainFocus>
      <div {...underlayProps} className={classes.overlay}>
        <div {...modalProps} ref={modalRef} className={classes.panel}>
          <section {...dialogProps} ref={dialogRef} className="outline-none">
            <h2 {...titleProps} className="sr-only">
              {title}
            </h2>
            <PressButton className={classes.close} onPress={state.close}>
              {MENU_CLOSE_LABEL}
            </PressButton>
            <ul className={classes.list}>
              {links.map((link) => (
                <li key={link.href} className={classes.item}>
                  <a href={link.href} aria-current={link.current ? "page" : undefined} className={classes.link} onClick={state.close}>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            {secondary !== undefined && <div className={classes.secondary}>{secondary}</div>}
          </section>
        </div>
      </div>
    </Overlay>
  );
}

/**
 * Internal: fullscreen menu on React Aria's modal dialog hooks. Focus is trapped while open,
 * `Esc`, the close button or any link closes it, and focus returns to the trigger.
 */
export function MenuOverlayBase({ triggerLabel, title, links, secondary, isOpen, defaultOpen, onOpenChange, className, ref, classes }: MenuOverlayBaseProps) {
  const state = useOverlay({ isOpen, defaultOpen, onOpenChange });
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { triggerProps } = useOverlayTrigger({ type: "dialog" }, state as unknown as AriaOverlayState, triggerRef);
  // `triggerProps.onPress` is `state.toggle`; the button presses `state.toggle` itself, so only the aria props are merged in.
  const { onPress: _toggle, ...aria } = triggerProps;
  return (
    <>
      <PressButton
        buttonRef={(node) => {
          triggerRef.current = node;
          if (typeof ref === "function") ref(node);
          else if (ref) (ref as { current: HTMLButtonElement | null }).current = node;
        }}
        className={cn(classes.trigger, className)}
        onPress={state.toggle}
        extra={aria}
      >
        {triggerLabel}
      </PressButton>
      {state.isOpen ? <Menu state={state} title={title} links={links} secondary={secondary} classes={classes} /> : null}
    </>
  );
}
