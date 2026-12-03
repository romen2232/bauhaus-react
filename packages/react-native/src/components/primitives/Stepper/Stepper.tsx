import type { StepperOwnProps, StepperStep } from "@bauhaus/core";
import { TEXT_ON, color, font, space, text } from "@bauhaus/tokens";
import { StyleSheet, Text, View } from "react-native";
import { HIDDEN } from "../../../lib/a11y";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type { StepperStep };
export type StepperProps = StepperOwnProps & NativeViewExtras;

const DOT = space(8);
const RING = 2;

/** Vertical numbered dots joined by a dashed line; colours can encode meaning. */
export function Stepper({ steps, current, style, testID }: StepperProps) {
  const id = (name: string) => testID && `${testID}-${name}`;
  return (
    <View testID={testID} accessibilityRole="list" style={[styles.root, style]}>
      {steps.map((step, i) => {
        const fill = step.color ?? "ink";
        const last = i === steps.length - 1;
        return (
          <View
            key={i}
            accessible
            testID={id(`step-${i}`)}
            accessibilityState={{ selected: i === current }}
            style={[styles.step, !last && styles.gap]}
          >
            {!last && <View {...HIDDEN} testID={id("connector")} style={styles.connector} />}
            {/* The web draws the current marker as an outline 2px outside the dot; the ring cancels its own size with a negative margin. */}
            <View style={[styles.ring, { borderColor: i === current ? color.ink : "transparent" }]}>
              <View testID={id(`dot-${i}`)} style={[styles.dot, { backgroundColor: color[fill] }]}>
                <Text style={[styles.number, { color: color[TEXT_ON[fill]] }]}>{i + 1}</Text>
              </View>
            </View>
            <View style={styles.label}>{labelChildren(step.label, styles.labelText)}</View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flexDirection: "column" },
  step: { flexDirection: "row", alignItems: "center", gap: space(4) },
  gap: { paddingBottom: space(8) },
  connector: {
    position: "absolute",
    top: DOT,
    bottom: 0,
    left: space(4),
    borderLeftWidth: 2,
    borderStyle: "dashed",
    borderColor: color.ink,
  },
  ring: {
    margin: -(RING * 2),
    padding: RING,
    borderWidth: RING,
    borderRadius: 9999,
  },
  dot: { width: DOT, height: DOT, borderRadius: 9999, alignItems: "center", justifyContent: "center" },
  number: { fontFamily: font.display.native.bold, fontSize: text.sm.size, lineHeight: text.sm.line },
  label: { flexShrink: 1 },
  labelText: { fontFamily: font.body.native.normal, fontSize: text.base.size, lineHeight: text.base.line, color: color.ink },
});
