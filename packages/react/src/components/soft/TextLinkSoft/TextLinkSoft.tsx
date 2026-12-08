import { TEXT_LINK_DEFAULTS, textLinkSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkSoftProps = Omit<TextLinkBaseProps, "classes">;

/**
 * Soft text link: underlined at rest with a faint rule, always carries an arrow (defaults to `→`). Text, underline
 * and focus ring take the surrounding text colour, so it reads on light and charcoal surfaces alike.
 */
export function TextLinkSoft({ arrow = TEXT_LINK_DEFAULTS.soft.arrow, ...props }: TextLinkSoftProps) {
  const { root, arrow: arrowSlot } = textLinkSoftRecipe();
  const classes = { root: cn(toClassName(root), "focus-visible:outline-current"), arrow: toClassName(arrowSlot) };
  return <TextLinkBase {...props} arrow={arrow} classes={classes} />;
}
