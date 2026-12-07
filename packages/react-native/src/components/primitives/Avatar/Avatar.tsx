import type { AvatarOwnProps, AvatarRings, AvatarSize } from "@bauhaus/core";
import { color, space } from "@bauhaus/tokens";
import { Image, StyleSheet, View } from "react-native";
import { HIDDEN, imageA11y } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type { AvatarRings, AvatarSize };
export type AvatarProps = AvatarOwnProps &
  NativeViewExtras & {
    /** URL of the portrait image. */
    src: string;
  };

const SIZES: Record<AvatarSize, number> = { sm: space(10), md: space(16), lg: space(32) };

// Ring n sits further out than ring n-1 (web -inset-2/4/6).
const RING_INSETS = [-space(2), -space(4), -space(6)] as const;

/** Circular portrait crop with optional orbit rings. `style` styles the wrapper. */
export function Avatar({ src, alt, rings = 0, size = "md", style, testID }: AvatarProps) {
  const px = SIZES[size];
  return (
    <View testID={testID} style={[styles.root, { width: px, height: px }, style]}>
      {RING_INSETS.slice(0, rings).map((inset, i) => (
        <View
          key={inset}
          testID={testID && `${testID}-ring-${i + 1}`}
          {...HIDDEN}
          style={[styles.ring, { top: inset, right: inset, bottom: inset, left: inset }]}
        />
      ))}
      <Image source={{ uri: src }} {...imageA11y(alt)} resizeMode="cover" style={styles.image} />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { position: "relative", flexShrink: 0 },
  ring: { position: "absolute", borderRadius: 9999, borderWidth: 1, borderColor: color.ink },
  image: { width: "100%", height: "100%", borderRadius: 9999 },
});
