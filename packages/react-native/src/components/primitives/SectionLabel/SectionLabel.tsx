import type { SectionLabelOwnProps } from "@bauhaus/core";
import { color, font, text, tracking } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import type { TextStyle } from "react-native";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type SectionLabelProps = SectionLabelOwnProps & NativeViewExtras & { children?: ReactNode };

const label: TextStyle = {
  fontFamily: font.body.native.normal,
  fontSize: text.xs.size,
  lineHeight: text.xs.line,
  letterSpacing: tracking.label * text.xs.size,
  textTransform: "uppercase",
  color: color.ink,
};

/** Uppercase micro label with a parenthesised section marker. */
export function SectionLabel({ marker, style, testID, children }: SectionLabelProps) {
  return (
    <View testID={testID} style={[styles.row, style]}>
      {labelChildren(`(${marker})`, label)}
      {children !== undefined && labelChildren(children, label)}
    </View>
  );
}

const styles = StyleSheet.create({ row: { flexDirection: "row", alignItems: "baseline", gap: 8 } });
