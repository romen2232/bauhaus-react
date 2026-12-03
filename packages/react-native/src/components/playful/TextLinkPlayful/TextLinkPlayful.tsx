import { textLinkPlayfulRecipe } from "@bauhaus/core";
import type { TextLinkOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { TextLinkBase } from "../../_base/TextLink/TextLinkBase";
import type { NativeTextExtras } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type TextLinkPlayfulProps = TextLinkOwnProps &
  NativeTextExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Playful inline link with a thick underline. */
export function TextLinkPlayful(props: TextLinkPlayfulProps) {
  return <TextLinkBase {...props} recipe={textLinkPlayfulRecipe()} />;
}

inlineText(TextLinkPlayful);
