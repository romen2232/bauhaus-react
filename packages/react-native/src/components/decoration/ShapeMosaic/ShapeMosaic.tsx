import type { ShapeMosaicOwnProps } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { Shape } from "../Shape/Shape";

export type ShapeMosaicProps = ShapeMosaicOwnProps & NativeViewExtras & NativeRefExtras;

/** Edge-to-edge grid of shape tiles. Decorative. */
export function ShapeMosaic({ cols, tiles, style, testID, ref }: ShapeMosaicProps) {
  return (
    <View ref={ref} testID={testID} style={[{ flexDirection: "row", flexWrap: "wrap" }, style]} {...HIDDEN}>
      {tiles.map((tile, i) => (
        <View
          key={i}
          testID={testID ? `${testID}-cell-${i}` : undefined}
          style={{ width: `${100 / cols}%`, aspectRatio: 1, overflow: "hidden", backgroundColor: HEX[tile.background ?? "paper"] }}
        >
          <Shape kind={tile.kind} color={tile.color} rotate={tile.rotate} />
        </View>
      ))}
    </View>
  );
}
