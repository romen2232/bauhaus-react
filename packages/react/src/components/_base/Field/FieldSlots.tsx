import type { HTMLAttributes, LabelHTMLAttributes, ReactNode } from "react";
import { cn } from "../../../lib/cn.js";

/** The class strings of a field's shared parts: label, required marker, help text and error. */
export type FieldClassSet = {
  root: string;
  label: string;
  required: string;
  description: string;
  error: string;
  errorMarker: string;
};

/** True for content that renders nothing (also decides whether a description is linked). */
export const isEmpty = (children: ReactNode) => children === undefined || children === null || children === false || children === "";

/** Internal: label with an optional "(required)" marker. `labelProps` come from a `react-aria` hook. */
export function FieldLabel({
  classes,
  hideLabel,
  isRequired,
  labelProps,
  elementType = "label",
  children,
}: {
  classes: Pick<FieldClassSet, "label" | "required">;
  hideLabel?: boolean;
  isRequired?: boolean;
  labelProps?: LabelHTMLAttributes<HTMLElement>;
  /** Use `"span"` when the label sits inside another label (toggle controls). */
  elementType?: "label" | "span";
  children: ReactNode;
}) {
  const Tag = elementType;
  return (
    <Tag {...labelProps} className={cn(classes.label, hideLabel && "sr-only")}>
      {children}
      {isRequired ? <span className={classes.required}> (required)</span> : null}
    </Tag>
  );
}

/** Internal: help text. `descriptionProps` carry the id that `aria-describedby` points at. Renders nothing when empty. */
export function FieldDescription({
  classes,
  descriptionProps,
  children,
}: {
  classes: Pick<FieldClassSet, "description">;
  descriptionProps?: HTMLAttributes<HTMLElement>;
  children?: ReactNode;
}) {
  if (isEmpty(children)) return null;
  return (
    <span {...descriptionProps} className={classes.description}>
      {children}
    </span>
  );
}

/** Internal: error text shown only while the field is invalid, with an optional marker. */
export function FieldMessage({
  classes,
  errorMessageProps,
  isInvalid,
  children,
}: {
  classes: Pick<FieldClassSet, "error" | "errorMarker">;
  errorMessageProps?: HTMLAttributes<HTMLElement>;
  isInvalid: boolean;
  children?: ReactNode;
}) {
  if (!isInvalid) return null;
  return (
    <span {...errorMessageProps} className={classes.error}>
      {classes.errorMarker === "" ? null : <span aria-hidden className={classes.errorMarker} />}
      {children}
    </span>
  );
}
