import type { GridCols, GridGap, GridOwnProps } from "@bauhaus/core";
import { color, space } from "@bauhaus/tokens";
import { Children } from "react";
import type { ReactNode } from "react";
import { StyleSheet, View } from "react-native";
import { chunk } from "../../../lib/chunk";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";

export type { GridCols, GridGap };
export type GridProps = GridOwnProps & NativeViewExtras & { children?: ReactNode };

const GAPS: Record<GridGap, number> = { none: 0, sm: space(2), md: space(6), lg: space(10) };

/**
 * Modular layout grid. Below md it is a single column, like the web's mobile layout; from md it lays
 * children in rows of `cols`. `ruled` draws 1px separator views between cells and a 1px frame.
 */
export function Grid({ cols = 12, gap = "md", ruled = false, children, style, testID }: GridProps) {
  const wide = useIsWide();
  const perRow = wide ? cols : 1;
  const cells = Children.toArray(children).flatMap((c, i) => {
    const content = labelChildren(c, styles.text);
    return [{ key: i, content }];
  });
  const rows = chunk(cells, perRow);
  const id = (name: string) => testID && `${testID}-${name}`;
  const gapPx = ruled ? 0 : GAPS[gap];
  const vertical = (key: string) => (
    <View key={key} testID={id("separator")} style={{ width: 1, alignSelf: "stretch", backgroundColor: color.rule }} />
  );
  return (
    <View
      testID={testID}
      style={[{ flexDirection: "column", gap: gapPx }, ruled && styles.frame, style]}
    >
      {rows.flatMap((row, r) => [
        ruled && r > 0 ? <View key={`rule-${r}`} testID={id("separator")} style={styles.horizontal} /> : null,
        <View key={`row-${r}`} testID={id(`row-${r}`)} style={{ flexDirection: "row", gap: gapPx }}>
          {row.flatMap((cell, c) => [
            ruled && c > 0 ? vertical(`sep-${cell.key}`) : null,
            <View key={`cell-${cell.key}`} testID={id(`cell-${cell.key}`)} style={[styles.cell, ruled && styles.ruledCell]}>
              {cell.content}
            </View>,
          ])}
          {row.length < perRow &&
            Array.from({ length: perRow - row.length }, (_, k) => (
              <View key={`fill-${k}`} style={[styles.cell, ruled && styles.ruledCell]} />
            ))}
        </View>,
      ])}
    </View>
  );
}

const styles = StyleSheet.create({
  frame: { borderWidth: 1, borderColor: color.rule },
  horizontal: { height: 1, backgroundColor: color.rule },
  cell: { flexGrow: 1, flexShrink: 1, flexBasis: 0 },
  ruledCell: { backgroundColor: color.paper },
  text: { color: color.ink },
});
