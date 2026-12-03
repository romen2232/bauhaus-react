import type { DisplayHeadingOwnProps, DisplayHeadingSize } from "@bauhaus/core";
import { color, font, text, tracking } from "@bauhaus/tokens";
import type { TextToken } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { TextStyle } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeTextExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";

export type { DisplayHeadingSize };
export type DisplayHeadingProps = DisplayHeadingOwnProps & NativeTextExtras & { children?: ReactNode };

/** Mobile size, then the `md:` size. */
const SIZES: Record<DisplayHeadingSize, [TextToken, TextToken]> = {
  xl: ["4xl", "5xl"],
  "2xl": ["5xl", "7xl"],
  "3xl": ["6xl", "8xl"],
  "4xl": ["7xl", "9xl"],
};

const ECHO_OFFSET_EM = 0.12;

/** Giant geometric display heading. The echo is a hidden offset copy drawn behind the text. */
export function DisplayHeading({ size = "2xl", echo = false, style, testID, children }: DisplayHeadingProps) {
  const fontSize = text[SIZES[size][useIsWide() ? 1 : 0]].size;
  const base: TextStyle = {
    fontFamily: font.display.native.black,
    fontSize,
    lineHeight: fontSize * 0.9,
    letterSpacing: tracking.tight * fontSize,
    textTransform: "uppercase",
    color: color.ink,
  };
  const heading = (
    <Text accessibilityRole="header" testID={testID} style={[base, style]}>
      {children}
    </Text>
  );
  if (!echo) return heading;
  return (
    <View>
      <Text {...HIDDEN} style={[base, style, styles.echo, { top: fontSize * ECHO_OFFSET_EM }]}>
        {children}
      </Text>
      {heading}
    </View>
  );
}

const styles = StyleSheet.create({ echo: { position: "absolute", left: 0, color: color.sky } });
