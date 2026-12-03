import { clampProgress } from "@bauhaus/core";
import type { ProgressRuleOwnProps } from "@bauhaus/core";
import { color } from "@bauhaus/tokens";
import { StyleSheet, View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type ProgressRuleProps = ProgressRuleOwnProps & NativeViewExtras;

/** Thin track with a filled segment. Without `label` it is decorative and hidden from screen readers. */
export function ProgressRule({ value, label, color: tone = "blue", style, testID }: ProgressRuleProps) {
  const v = clampProgress(value);
  const a11y =
    label === undefined
      ? HIDDEN
      : {
          accessible: true,
          accessibilityRole: "progressbar" as const,
          accessibilityLabel: label,
          accessibilityValue: { min: 0, max: 100, now: Math.round(v * 100) },
        };
  return (
    <View testID={testID} {...a11y} style={[styles.track, style]}>
      <View
        testID={testID && `${testID}-fill`}
        style={[styles.fill, { width: `${v * 100}%`, backgroundColor: color[tone] }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  track: { height: 2, width: "100%", backgroundColor: color.rule },
  fill: { position: "absolute", top: 0, bottom: 0, left: 0 },
});
