import { TEXT_LINK_DEFAULTS, textLinkSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkSoftProps = Omit<TextLinkBaseProps, "classes">;

/** Soft text link: no underline, always carries an arrow (defaults to `→`). */
export function TextLinkSoft({ arrow = TEXT_LINK_DEFAULTS.soft.arrow, ...props }: TextLinkSoftProps) {
  const { root, arrow: arrowSlot } = textLinkSoftRecipe();
  return <TextLinkBase {...props} arrow={arrow} classes={{ root: toClassName(root), arrow: toClassName(arrowSlot) }} />;
}
