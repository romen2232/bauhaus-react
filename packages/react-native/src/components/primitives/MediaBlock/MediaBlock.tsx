import type { MediaBlockOwnProps } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { Image, StyleSheet, View } from "react-native";
import { HIDDEN, imageA11y } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type MediaBlockProps = MediaBlockOwnProps & NativeViewExtras;

/**
 * Black-and-white image placed over a flat colour block. The image covers the block, so use a
 * cut-out (transparent background): the colour shows only through transparent areas. Greyscale needs Android 12+
 * (API 31); on iOS the filter is a no-op by default in RN 0.88, so the image shows in colour.
 */
export function MediaBlock({ src, alt, color = "blue", style, testID }: MediaBlockProps) {
  return (
    <View testID={testID} style={[styles.root, style]}>
      <View testID={testID && `${testID}-block`} {...HIDDEN} style={[styles.block, { backgroundColor: HEX[color] }]} />
      <Image source={{ uri: src }} {...imageA11y(alt)} resizeMode="cover" style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: "relative" },
  block: { position: "absolute", left: 0, right: 0, top: "25%", bottom: 0 },
  image: { width: "100%", aspectRatio: 1, filter: [{ grayscale: 1 }] },
});
