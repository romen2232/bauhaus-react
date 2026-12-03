import { useButton } from "@bauhaus/core";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "../../../lib/cn.js";

/** Class slots a look skin fills in. */
export type ButtonBaseClasses = { root: string };

type Shared = {
  classes: ButtonBaseClasses;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
};

export type ButtonBaseAsButton = Shared & Omit<ComponentProps<"button">, keyof Shared> & { href?: undefined };
export type ButtonBaseAsLink = Shared & Omit<ComponentProps<"a">, keyof Shared> & { href: string };
export type ButtonBaseProps = ButtonBaseAsButton | ButtonBaseAsLink;

/**
 * Internal: renders what `useButton` decides. Renders `<a>` when `href` is given.
 * A disabled link drops `href` and `onClick` and is removed from the tab order.
 */
export function ButtonBase(props: ButtonBaseProps) {
  const { isDisabled, guard } = useButton(props);
  const root = cn(props.classes.root, props.className);

  if (props.href !== undefined) {
    const { classes: _c, className: _cl, disabled: _d, href, onClick, ...rest } = props;
    return isDisabled ? (
      <a {...rest} role="link" aria-disabled="true" tabIndex={-1} className={root} />
    ) : (
      <a {...rest} href={href} onClick={guard(onClick)} className={root} />
    );
  }

  const { classes: _c, className: _cl, href: _h, disabled: _d, type = "button", ...rest } = props;
  return <button {...rest} type={type} disabled={isDisabled} className={root} />;
}
