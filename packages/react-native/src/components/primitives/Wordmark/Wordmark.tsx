import type { WordmarkOwnProps } from "@bauhaus/core";
import { color, font, tracking } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { Text, useWindowDimensions } from "react-native";
import type { NativeTextExtras } from "../../../lib/native-extras";

export type WordmarkProps = WordmarkOwnProps & NativeTextExtras & { children?: ReactNode };

/** Giant word at 18% of the window width. Static on native: no scroll shrink, no sticky. */
export function Wordmark({ as = "h1", style, testID, children }: WordmarkProps) {
  const fontSize = useWindowDimensions().width * 0.18;
  return (
    <Text
      accessibilityRole={as === "h1" ? "header" : undefined}
      testID={testID}
      style={[
        {
          fontFamily: font.grotesk.native.normal,
          fontSize,
          lineHeight: fontSize * 0.85,
          letterSpacing: tracking.display * fontSize,
          textTransform: "uppercase",
          color: color.ink,
        },
        style,
      ]}
    >
      {children}
    </Text>
  );
}
