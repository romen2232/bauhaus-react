import { textLinkPlayfulRecipe } from "@bauhaus/core";
import type { TextLinkOwnProps } from "@bauhaus/core";
import { TextLinkBase } from "../../_base/TextLink/TextLinkBase";
import type { NativeTextExtras, NativeLinkExtras } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type TextLinkPlayfulProps = TextLinkOwnProps &
  NativeTextExtras & NativeLinkExtras;

/** Playful inline link with a thick underline. */
export function TextLinkPlayful(props: TextLinkPlayfulProps) {
  return <TextLinkBase {...props} recipe={textLinkPlayfulRecipe()} />;
}

inlineText(TextLinkPlayful);
