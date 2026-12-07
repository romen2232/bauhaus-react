import type { CompositionOwnProps } from "@bauhaus/core";
import { compositionRect } from "@bauhaus/core";
import { View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";

export type CompositionProps = CompositionOwnProps & NativeViewExtras & NativeRefExtras;

/** Decorative grid of shapes and patterns placed by explicit cells (BHause hero composition). Fills its parent. */
export function Composition({ cols, rows, cells, style, testID, ref }: CompositionProps) {
  return (
    <View ref={ref} testID={testID} style={[{ position: "relative", width: "100%", height: "100%" }, style]} {...HIDDEN}>
      {cells.map((cell, i) => (
        <View key={i} testID={testID ? `${testID}-cell-${i}` : undefined} style={{ position: "absolute", ...compositionRect(cell, cols, rows) }}>
          {cell.node}
        </View>
      ))}
    </View>
  );
}
