import { cardSoftRecipe } from "@bauhaus/core";
import type { CardOwnProps } from "@bauhaus/core";
import { CardBase } from "../../_base/Card/CardBase";
import type { NativeViewExtras, NativeLinkExtras } from "../../../lib/native-extras";

export type CardSoftProps = CardOwnProps &
  NativeViewExtras & NativeLinkExtras;

/**
 * Soft content panel: a rounded paper surface with a charcoal outline, so nested controls keep their light-ground
 * colours. The header is a charcoal block with paper text and a decorative red circle; without a header the card
 * shows a thin charcoal band. With `href` it is one link that turns white with an ink outline while pressed.
 */
export function CardSoft(props: CardSoftProps) {
  return <CardBase {...props} recipe={cardSoftRecipe({ linked: props.href !== undefined })} />;
}
