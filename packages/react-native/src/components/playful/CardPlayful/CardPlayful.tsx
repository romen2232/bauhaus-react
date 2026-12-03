import { cardPlayfulRecipe } from "@bauhaus/core";
import type { CardOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { CardBase } from "../../_base/Card/CardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type CardPlayfulProps = CardOwnProps &
  NativeViewExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Sharp content panel with a hard shadow. With `href` it is one link: pressing it grows the shadow and lifts the card. */
export function CardPlayful(props: CardPlayfulProps) {
  return <CardBase {...props} recipe={cardPlayfulRecipe({ linked: props.href !== undefined })} />;
}
