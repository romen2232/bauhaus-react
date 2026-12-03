import { textLinkSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { TextLinkBase, type TextLinkBaseProps } from "../../_base/TextLink/TextLinkBase.js";

export type TextLinkSwissProps = Omit<TextLinkBaseProps, "classes">;

/** Swiss text link with an optional decorative arrow and hover-only underline. */
export function TextLinkSwiss(props: TextLinkSwissProps) {
  const { root, arrow: arrowSlot } = textLinkSwissRecipe();
  return <TextLinkBase {...props} classes={{ root: toClassName(root), arrow: toClassName(arrowSlot) }} />;
}
