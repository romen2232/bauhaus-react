import type { ReactElement } from "react";

/** Marks a component that renders a `Text`, so `labelChildren` keeps it inside the surrounding label. */
export function inlineText<T extends object>(component: T): T {
  Object.assign(component, { inlineText: true });
  return component;
}

export const isInlineText = (el: ReactElement): boolean =>
  typeof el.type !== "string" && (el.type as { inlineText?: boolean }).inlineText === true;
