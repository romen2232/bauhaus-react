import { arrowLinkRecipe } from "@bauhaus/core";
import type { ArrowLinkDirection, ArrowLinkOwnProps, ArrowLinkSize } from "@bauhaus/core";
import { TextLinkBase } from "../../_base/TextLink/TextLinkBase";
import { useIsWide } from "../../../lib/use-is-wide";
import type { NativeTextExtras, NativeLinkExtras } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type { ArrowLinkDirection, ArrowLinkSize };
export type ArrowLinkProps = ArrowLinkOwnProps &
  NativeTextExtras & NativeLinkExtras;

/** Inline link with a directional arrow. The hero size steps up at the `md` width. */
export function ArrowLink({ direction = "right", size = "md", ...rest }: ArrowLinkProps) {
  const wide = useIsWide();
  return <TextLinkBase {...rest} arrow={direction} recipe={arrowLinkRecipe({ size, direction, wide })} />;
}

inlineText(ArrowLink);
