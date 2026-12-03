import type { TimelineItem, TimelineOwnProps } from "@bauhaus/core";
import { color, font, space, text } from "@bauhaus/tokens";
import { StyleSheet, Text, View } from "react-native";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type { TimelineItem };
export type TimelineProps = TimelineOwnProps & NativeViewExtras;

/** List of year markers in large type, each with its content. */
export function Timeline({ items, style, testID }: TimelineProps) {
  return (
    <View testID={testID} accessibilityRole="list" style={[styles.root, style]}>
      {items.map((item, i) => (
        <View key={item.year} testID={testID && `${testID}-item-${i}`} style={styles.item}>
          <Text style={styles.year}>{item.year}</Text>
          <View style={styles.content}>{labelChildren(item.content, styles.label)}</View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "column" },
  item: {
    flexDirection: "row",
    alignItems: "baseline",
    gap: space(6),
    borderTopWidth: 1,
    borderTopColor: color.rule,
    paddingVertical: space(4),
  },
  year: {
    fontFamily: font.display.native.normal,
    fontSize: text["5xl"].size,
    lineHeight: text["5xl"].size,
    fontVariant: ["tabular-nums"],
    color: color.ink,
  },
  content: { flexShrink: 1 },
  label: { fontFamily: font.body.native.normal, fontSize: text.base.size, lineHeight: text.base.line, color: color.ink },
});
