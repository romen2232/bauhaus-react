import { textLinkPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkPlayfulProps = Omit<TextLinkBaseProps, "classes">;

/** Text link with a thick offset underline (Modulo "See the courses"). */
export function TextLinkPlayful(props: TextLinkPlayfulProps) {
  const { root, arrow: arrowSlot } = textLinkPlayfulRecipe();
  return <TextLinkBase {...props} classes={{ root: toClassName(root), arrow: toClassName(arrowSlot) }} />;
}
