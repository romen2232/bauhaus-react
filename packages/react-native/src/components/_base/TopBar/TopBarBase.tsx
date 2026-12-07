import type { Recipe } from "@bauhaus/core";
import type { ReactNode } from "react";
import { View } from "react-native";
import { hexOf } from "../../../adapter/style-map";
import { Ground } from "../../../lib/ground";
import { toStyles } from "../../../adapter/to-style";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";

export type TopBarBaseProps = NativeViewExtras & {
  recipe: Recipe<"root" | "brand" | "meta" | "action">;
  brand: ReactNode;
  meta?: ReactNode[];
  action?: ReactNode;
};

/**
 * Internal: a header row of cells. `meta` shows from the md width, like the web `md:block`.
 * A root with a border is a ruled bar: every cell after the first gets a left rule in that colour and width (web `divide-x`).
 */
export function TopBarBase({ recipe, brand, meta = [], action, style, testID }: TopBarBaseProps) {
  const wide = useIsWide();
  const s = toStyles(recipe, { pressed: false, reducedMotion: false });
  const border = recipe.root.box.border;
  const rule = border && border.color !== "transparent" ? hexOf(border.color) : undefined;
  const ruleWidth = border?.width ?? 1;
  const inherit = { color: s.root.label.color };
  const id = (name: string) => testID && `${testID}-${name}`;
  const cells: { key: string; slot: "brand" | "meta" | "action"; content: ReactNode; testID?: string }[] = [
    { key: "brand", slot: "brand", content: brand, testID: id("brand") },
    ...(wide ? meta.map((m, i) => ({ key: `meta-${i}`, slot: "meta" as const, content: m, testID: id(`meta-${i}`) })) : []),
    ...(action ? [{ key: "action", slot: "action" as const, content: action, testID: id("action") }] : []),
  ];
  return (
    <View testID={testID} style={[s.root.container, style]}>
      <Ground color={s.root.label.color}>
        {cells.map((c, i) => (
          <View
            key={c.key}
            testID={c.testID}
            style={[s[c.slot].container, i > 0 && rule ? { borderLeftWidth: ruleWidth, borderLeftColor: rule } : null]}
          >
            {labelChildren(c.content, [inherit, s[c.slot].label])}
          </View>
        ))}
      </Ground>
    </View>
  );
}
