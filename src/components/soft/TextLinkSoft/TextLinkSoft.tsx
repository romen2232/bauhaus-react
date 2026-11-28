import { cn } from "../../../lib/cn.js";
import { FOCUS_RING } from "../../../lib/styles.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkSoftProps = Omit<TextLinkBaseProps, "classes">;

const CLASSES = {
  root: cn(
    "inline-flex items-baseline gap-2 font-bh-display font-normal text-bh-ink underline decoration-1 underline-offset-4 decoration-bh-charcoal/40 hover:decoration-2 hover:decoration-bh-ink motion-safe:transition-colors motion-safe:duration-200 motion-safe:ease-out",
    FOCUS_RING,
  ),
  arrow: "",
};

/** Soft text link: underlined at rest with a faint charcoal rule that firms up to ink on hover; always carries an arrow (defaults to `→`). */
export function TextLinkSoft({ arrow = "right", ...props }: TextLinkSoftProps) {
  return <TextLinkBase {...props} arrow={arrow} classes={CLASSES} />;
}
