import { TEXT_LINK_DEFAULTS, textLinkSoftRecipe } from "@bauhaus/core";
import type { TextLinkOwnProps } from "@bauhaus/core";
import { TextLinkBase } from "../../_base/TextLink/TextLinkBase";
import type { NativeTextExtras, NativeLinkExtras } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type TextLinkSoftProps = TextLinkOwnProps &
  NativeTextExtras & NativeLinkExtras;

/**
 * Soft inline link: underlined at rest with a faint rule, defaults to a `→` arrow. Text and underline take the text
 * colour of the surface it sits on, so it reads on light and charcoal surfaces alike.
 */
export function TextLinkSoft({ arrow = TEXT_LINK_DEFAULTS.soft.arrow, ...rest }: TextLinkSoftProps) {
  return <TextLinkBase {...rest} arrow={arrow} recipe={textLinkSoftRecipe()} />;
}

inlineText(TextLinkSoft);
