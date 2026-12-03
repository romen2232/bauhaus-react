import type { ReactNode } from "react";

const text = (node: ReactNode): string | undefined => (typeof node === "string" && node !== "" ? node : undefined);

/**
 * The text a screen reader needs after the label, for platforms with no `aria-describedby`.
 * Only string parts count. The error comes first while the field is invalid.
 */
export function fieldHint(o: { description?: ReactNode; error?: ReactNode; isInvalid: boolean }): string | undefined {
  const parts = [o.isInvalid ? text(o.error) : undefined, text(o.description)].filter((p): p is string => p !== undefined);
  return parts.length > 0 ? parts.join(". ") : undefined;
}
