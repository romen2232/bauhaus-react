import { cardSoftRecipe } from "@bauhaus/core";
import type { CardOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { CardBase } from "../../_base/Card/CardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type CardSoftProps = CardOwnProps &
  NativeViewExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Soft content panel; with `href` it is one link that darkens while pressed. */
export function CardSoft(props: CardSoftProps) {
  return <CardBase {...props} recipe={cardSoftRecipe({ linked: props.href !== undefined })} />;
}
