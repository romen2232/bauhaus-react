import type { RuledListItem, RuledListOffset, RuledListOwnProps } from "@bauhaus/core";
import { color, font, space, text } from "@bauhaus/tokens";
import { StyleSheet, View } from "react-native";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type { RuledListItem, RuledListOffset };
export type RuledListProps = RuledListOwnProps & NativeViewExtras;

// Offsets step in eighths of the row, same as the web.
const OFFSETS: Record<RuledListOffset, `${number}%` | 0> = { 0: 0, 1: "12.5%", 2: "25%", 3: "37.5%" };

/** Items laid on 1px horizontal rules, optionally offset across the row. */
export function RuledList({ items, style, testID }: RuledListProps) {
  return (
    <View testID={testID} accessibilityRole="list" style={[styles.root, style]}>
      {items.map((item, i) => (
        <View
          key={i}
          testID={testID && `${testID}-item-${i}`}
          style={[styles.item, { paddingLeft: OFFSETS[item.offset ?? 0] }]}
        >
          {labelChildren(item.content, styles.label)}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { borderTopWidth: 1, borderTopColor: color.rule },
  item: { borderBottomWidth: 1, borderBottomColor: color.rule, paddingVertical: space(2) },
  label: {
    fontFamily: font.body.native.normal,
    fontSize: text.base.size,
    lineHeight: text.base.line,
    textTransform: "uppercase",
    color: color.ink,
  },
});
