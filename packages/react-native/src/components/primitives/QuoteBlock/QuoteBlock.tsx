import type { QuoteBlockOwnProps } from "@bauhaus/core";
import { color, font, space, text, tracking } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";
import type { TextStyle } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type QuoteBlockProps = QuoteBlockOwnProps & NativeViewExtras & { children?: ReactNode };

const quote: TextStyle = {
  fontFamily: font.display.native.normal,
  fontSize: text["3xl"].size,
  lineHeight: text["3xl"].size * 1.25,
  color: color.ink,
};
const mark: TextStyle = {
  fontFamily: font.display.native.normal,
  fontSize: text["8xl"].size,
  lineHeight: text["8xl"].size,
  color: color.muted,
};
const citeLabel: TextStyle = {
  fontFamily: font.body.native.normal,
  fontSize: text.xs.size,
  lineHeight: text.xs.line,
  letterSpacing: tracking.label * text.xs.size,
  textTransform: "uppercase",
  fontStyle: "normal",
  color: color.ink,
};

/** Quotation with an oversized, faded quote mark. Sans only. */
export function QuoteBlock({ cite, style, testID, children }: QuoteBlockProps) {
  return (
    <View testID={testID} style={[styles.root, style]}>
      <Text {...HIDDEN} style={[styles.mark, mark]}>
        “
      </Text>
      <View>{labelChildren(children, quote)}</View>
      {cite !== undefined && <View style={styles.cite}>{labelChildren(cite, citeLabel)}</View>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { paddingTop: space(12) },
  mark: { position: "absolute", top: 0, left: 0 },
  cite: { marginTop: space(6) },
});
