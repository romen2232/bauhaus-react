import { textLinkSwissRecipe } from "@bauhaus/core";
import type { TextLinkOwnProps } from "@bauhaus/core";
import type { GestureResponderEvent } from "react-native";
import { TextLinkBase } from "../../_base/TextLink/TextLinkBase";
import type { NativeTextExtras } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type TextLinkSwissProps = TextLinkOwnProps &
  NativeTextExtras & { onPress?: (e: GestureResponderEvent) => void; accessibilityLabel?: string };

/** Swiss inline link: underlined only while pressed. */
export function TextLinkSwiss(props: TextLinkSwissProps) {
  return <TextLinkBase {...props} recipe={textLinkSwissRecipe()} />;
}

inlineText(TextLinkSwiss);
