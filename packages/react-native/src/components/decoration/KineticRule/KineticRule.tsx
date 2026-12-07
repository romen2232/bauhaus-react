import type { KineticRuleOwnProps } from "@bauhaus/core";
import { DECORATION_MOTION } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion } from "react-native-reanimated";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { useLoop } from "../../../lib/use-loop";

export type KineticRuleProps = KineticRuleOwnProps & NativeViewExtras & NativeRefExtras;

/** 0 to 1 and back inside one loop, like the `bh-grow` and `bh-slide` keyframes (0% and 100% equal, 50% the far end). */
const forthAndBack = (p: number) => {
  "worklet";
  return p < 0.5 ? p * 2 : (1 - p) * 2;
};

/**
 * A rule that grows and shrinks while a dot slides along it (BHause.mp4 kinetic geometry). Static under
 * reduced motion: the rule is full width and the dot rests at the start.
 */
export function KineticRule({ color = "ink", style, testID, ref }: KineticRuleProps) {
  const reduced = useReducedMotion();
  const grow = useLoop(true, DECORATION_MOTION.grow.durationMs);
  const slide = useLoop(true, DECORATION_MOTION.slide.durationMs);
  const from = DECORATION_MOTION.grow.fromScaleX;
  const ruleMotion = useAnimatedStyle(() => ({ transform: [{ scaleX: reduced ? 1 : from + (1 - from) * forthAndBack(grow.value) }] }));
  const dotMotion = useAnimatedStyle(() => ({ left: `${reduced ? 0 : forthAndBack(slide.value) * 100}%` }));
  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);

  return (
    <View ref={ref} testID={testID} style={[{ position: "relative", height: 12, width: "100%" }, style]} {...HIDDEN}>
      <Animated.View
        testID={id("rule")}
        style={[{ position: "absolute", left: 0, right: 0, top: 5, height: 2, backgroundColor: HEX[color], transformOrigin: "left center" }, ruleMotion]}
      />
      <Animated.View
        testID={id("dot")}
        style={[{ position: "absolute", top: 0, width: 12, height: 12, marginLeft: -6, borderRadius: 6, backgroundColor: HEX[color] }, dotMotion]}
      />
    </View>
  );
}
