import { footerColumns } from "@bauhaus/core";
import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { View } from "react-native";
import { hexOf } from "../../../adapter/style-map";
import { Ground } from "../../../lib/ground";
import { toStyles } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";

export type FooterBaseProps = NativeViewExtras & {
  recipe: Recipe<"root" | "grid" | "column" | "bottom">;
  columns: ReactNode[];
  bottom?: ReactNode;
};

/**
 * Internal: a footer of column cells. Below md the columns stack; from md they lay out in rows of
 * `footerColumns(n)`. A grid with a border is ruled: separator views of the grid border width stand in for the web gap rules.
 */
export function FooterBase({ recipe, columns, bottom, style, testID }: FooterBaseProps) {
  const wide = useIsWide();
  const s = toStyles(recipe, { pressed: false, reducedMotion: false });
  const border = recipe.grid.box.border;
  const rule = border && border.color !== "transparent" ? hexOf(border.color) : undefined;
  const ruleWidth = border?.width ?? 1;
  const inherit = { color: s.root.label.color };
  const id = (name: string) => testID && `${testID}-${name}`;
  const perRow = wide ? footerColumns(columns.length) : 1;
  const rows: ReactNode[][] = [];
  if (!wide) rows.push(columns);
  else for (let i = 0; i < columns.length; i += perRow) rows.push(columns.slice(i, i + perRow));
  const separator = (key: string, vertical: boolean) =>
    rule ? (
      <View
        key={key}
        testID={id("separator")}
        style={vertical ? { width: ruleWidth, alignSelf: "stretch", backgroundColor: rule } : { height: ruleWidth, backgroundColor: rule }}
      />
    ) : null;
  return (
    <View testID={testID} style={[s.root.container, style]}>
      <Ground color={s.root.label.color}>
        <View testID={id("grid")} style={s.grid.container}>
          {rows.map((row, r) => (
            <View key={r}>
              {r > 0 && separator(`rule-${r}`, false)}
              <View testID={id(`row-${r}`)} style={{ flexDirection: wide ? "row" : "column", gap: s.grid.container.gap }}>
                {row.flatMap((col, c) => {
                  const index = r * perRow + c;
                  return [
                    c > 0 && separator(`sep-${index}`, wide),
                    <View key={`col-${index}`} testID={id(`column-${index}`)} style={[s.column.container, wide && { flexGrow: 1, flexShrink: 1, flexBasis: 0 }]}>
                      <Ground color={s.column.label.color}>{labelChildren(col, [inherit, s.column.label])}</Ground>
                    </View>,
                  ];
                })}
                {wide && row.length < perRow && r > 0 &&
                  Array.from({ length: perRow - row.length }, (_, k) => <View key={`fill-${k}`} style={{ flexGrow: 1, flexShrink: 1, flexBasis: 0 }} />)}
              </View>
            </View>
          ))}
        </View>
        {bottom !== undefined && (
          <View testID={id("bottom")} style={s.bottom.container}>
            <Ground color={s.bottom.label.color}>{labelChildren(bottom, [inherit, s.bottom.label])}</Ground>
          </View>
        )}
      </Ground>
    </View>
  );
}
