import type { StatColumnItem, StatColumnsOwnProps } from "@bauhaus/core";
import { color, font, space, text } from "@bauhaus/tokens";
import { StyleSheet, Text, View } from "react-native";
import { chunk } from "../../../lib/chunk";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";
import { BigNumber } from "../BigNumber/BigNumber";

export type { StatColumnItem };
export type StatColumnsProps = StatColumnsOwnProps & NativeViewExtras;

/** Ruled row of stat columns: label, big value, title, sub-list. Stacked below md, columns from md. */
export function StatColumns({ items, style, testID }: StatColumnsProps) {
  const wide = useIsWide();
  const rows = chunk(items, wide ? Math.min(Math.max(items.length, 1), 4) : 1);
  const id = (name: string) => testID && `${testID}-${name}`;
  let seen = 0;
  return (
    <View testID={testID} style={[styles.root, style]}>
      {rows.map((row, r) => (
        <View key={r}>
          {r > 0 && <View testID={id("separator")} style={styles.horizontal} />}
          <View testID={id(`row-${r}`)} style={{ flexDirection: wide ? "row" : "column" }}>
            {row.flatMap((item, c) => {
              const index = seen++;
              const sep = c > 0 && (
                <View key={`sep-${index}`} testID={id("separator")} style={wide ? styles.vertical : styles.horizontal} />
              );
              return [
                sep || null,
                <View key={`item-${index}`} style={[styles.cell, wide && styles.wideCell]}>
                  <BigNumber label={item.label} value={item.value} />
                  {item.title !== undefined && <Text style={styles.title}>{item.title}</Text>}
                  {item.list !== undefined && (
                    <View accessibilityRole="list">
                      {item.list.map((entry, j) => (
                        <Text key={j} style={styles.entry}>
                          {entry}
                        </Text>
                      ))}
                    </View>
                  )}
                </View>,
              ];
            })}
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { borderTopWidth: 1, borderBottomWidth: 1, borderColor: color.rule },
  horizontal: { height: 1, backgroundColor: color.rule },
  vertical: { width: 1, alignSelf: "stretch", backgroundColor: color.rule },
  cell: { flexDirection: "column", gap: space(4), padding: space(6) },
  wideCell: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  title: { fontFamily: font.body.native.normal, fontSize: text.base.size, lineHeight: text.base.line, color: color.ink },
  entry: { fontFamily: font.body.native.normal, fontSize: text.sm.size, lineHeight: text.sm.line, color: color.mutedText },
});
