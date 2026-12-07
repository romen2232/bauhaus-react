import { cardSwissRecipe } from "@bauhaus/core";
import type { CardOwnProps } from "@bauhaus/core";
import { CardBase } from "../../_base/Card/CardBase";
import type { NativeViewExtras, NativeLinkExtras } from "../../../lib/native-extras";

export type CardSwissProps = CardOwnProps &
  NativeViewExtras & NativeLinkExtras;

/** Swiss hairline content panel; with `href` it is one link whose border turns ink while pressed. */
export function CardSwiss(props: CardSwissProps) {
  return <CardBase {...props} recipe={cardSwissRecipe({ linked: props.href !== undefined })} />;
}
