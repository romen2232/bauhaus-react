import { color, font, text } from "@bauhaus/tokens";
import { Text } from "react-native";
import type { NativeTextExtras, NativeChildren } from "../../../lib/native-extras";
import { inlineText } from "../../../lib/inline-text";

export type HighlightTextProps = NativeTextExtras & NativeChildren;
export type HighlightMarkProps = NativeTextExtras & NativeChildren;

function Mark({ style, testID, children }: HighlightMarkProps) {
  return (
    <Text testID={testID} style={[{ fontFamily: font.body.native.bold, color: color.ink }, style]}>
      {children}
    </Text>
  );
}

/** Muted paragraph where `HighlightText.Mark` children stand out in ink. */
export function HighlightText({ style, testID, children }: HighlightTextProps) {
  return (
    <Text
      testID={testID}
      style={[{ fontFamily: font.body.native.normal, fontSize: text.base.size, lineHeight: text.base.line, color: color.mutedText }, style]}
    >
      {children}
    </Text>
  );
}

HighlightText.Mark = inlineText(Mark);
