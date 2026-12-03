import type { BigNumberOwnProps, NumberColor } from "@bauhaus/core";
import { color, font, space, text, tracking } from "@bauhaus/tokens";
import { StyleSheet, Text, View } from "react-native";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type { NumberColor };
export type BigNumberProps = BigNumberOwnProps & NativeViewExtras;

/** A numeral as the hero: optional label above, caption below. */
export function BigNumber({ value, label, caption, color: tone = "ink", style, testID }: BigNumberProps) {
  return (
    <View testID={testID} style={[styles.root, style]}>
      {label !== undefined && <Text style={styles.label}>{label}</Text>}
      <Text style={[styles.value, { color: color[tone] }]}>{value}</Text>
      {caption !== undefined && <Text style={styles.caption}>{caption}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "column", gap: space(2) },
  label: {
    fontFamily: font.body.native.normal,
    fontSize: text.xs.size,
    lineHeight: text.xs.line,
    letterSpacing: tracking.label * text.xs.size,
    textTransform: "uppercase",
    color: color.ink,
  },
  value: {
    fontFamily: font.display.native.normal,
    fontSize: text["7xl"].size,
    lineHeight: text["7xl"].size,
    fontVariant: ["tabular-nums"],
  },
  caption: { fontFamily: font.body.native.normal, fontSize: text.sm.size, lineHeight: text.sm.line, color: color.mutedText },
});
