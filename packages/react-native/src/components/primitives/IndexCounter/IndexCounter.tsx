import type { IndexCounterOwnProps } from "@bauhaus/core";
import { color, font, text, tracking } from "@bauhaus/tokens";
import { StyleSheet, Text } from "react-native";
import type { NativeTextExtras } from "../../../lib/native-extras";

export type IndexCounterProps = IndexCounterOwnProps & NativeTextExtras;

const padded = (n: number, pad: number) => String(n).padStart(pad, "0");

/** Zero-padded index like `01` or `01 / 05`, announced as "1 of 5". */
export function IndexCounter({ current, total, pad = 2, style, testID }: IndexCounterProps) {
  const visible = total === undefined ? padded(current, pad) : `${padded(current, pad)} / ${padded(total, pad)}`;
  const spoken = total === undefined ? String(current) : `${current} of ${total}`;
  return (
    <Text accessible accessibilityLabel={spoken} testID={testID} style={[styles.root, style]}>
      {visible}
    </Text>
  );
}

const styles = StyleSheet.create({
  root: {
    fontFamily: font.mono.native.normal,
    fontSize: text.xs.size,
    lineHeight: text.xs.line,
    letterSpacing: tracking.label * text.xs.size,
    fontVariant: ["tabular-nums"],
    color: color.ink,
  },
});
