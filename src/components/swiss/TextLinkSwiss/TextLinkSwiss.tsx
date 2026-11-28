import { cn } from "../../../lib/cn.js";
import { FOCUS_RING, SWISS_MOTION } from "../../../lib/styles.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkSwissProps = Omit<TextLinkBaseProps, "classes">;

const CLASSES = {
  root: cn(
    "inline-flex items-baseline gap-2 font-bh-grotesk font-normal text-bh-ink underline decoration-1 underline-offset-4 hover:decoration-2",
    SWISS_MOTION,
    FOCUS_RING,
  ),
  arrow: "",
};

/** Swiss text link with an optional decorative arrow. Underlined at rest with a 1px rule that thickens to 2px on hover. */
export function TextLinkSwiss(props: TextLinkSwissProps) {
  return <TextLinkBase {...props} classes={CLASSES} />;
}
