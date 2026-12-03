import type { NumberStepperOwnProps } from "@bauhaus/core";
import { color, font, space, text } from "@bauhaus/tokens";
import { StyleSheet, Text, View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type NumberStepperProps = NumberStepperOwnProps & NativeViewExtras;

/** Current number large, with the next numbers ghosted beside it (decorative). */
export function NumberStepper({ value, ahead = 2, pad = 1, style, testID }: NumberStepperProps) {
  const fmt = (n: number) => String(n).padStart(pad, "0");
  const next = Array.from({ length: ahead }, (_, i) => value + i + 1);
  return (
    <View testID={testID} style={[styles.root, style]}>
      <Text style={styles.current}>{fmt(value)}</Text>
      <View {...HIDDEN} style={styles.ahead}>
        {next.map((n) => (
          <Text key={n} style={styles.ghost}>
            {fmt(n)}
          </Text>
        ))}
      </View>
    </View>
  );
}

const display = { fontFamily: font.display.native.normal, fontVariant: ["tabular-nums"] } as const;
const styles = StyleSheet.create({
  root: { flexDirection: "row", alignItems: "baseline", gap: space(4) },
  current: { ...display, fontSize: text["7xl"].size, lineHeight: text["7xl"].size, color: color.ink },
  ahead: { flexDirection: "row", gap: space(4) },
  ghost: { ...display, fontSize: text["5xl"].size, lineHeight: text["5xl"].size, color: color.muted },
});
