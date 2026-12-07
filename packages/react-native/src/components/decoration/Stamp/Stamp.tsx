import type { StampOwnProps } from "@bauhaus/core";
import { DECORATION_MOTION, STAMP_PATH, STAMP_SIZE, stampText } from "@bauhaus/core";
import { HEX, TEXT_ON } from "@bauhaus/tokens";
import { useId } from "react";
import { View } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Svg, { Defs, Path, Text as SvgText, TextPath } from "react-native-svg";
import { familyOf } from "../../../adapter/style-map";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { useLoop } from "../../../lib/use-loop";

export type StampProps = StampOwnProps & NativeViewExtras & NativeRefExtras;

/** Circular rotating text badge, 128 px by default. One image for screen readers, named by its text. */
export function Stamp({ text, color = "yellow", spin = false, style, testID, ref }: StampProps) {
  // useId output can contain characters that break url(#id) references; keep it alphanumeric.
  const pathId = `bh-stamp-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  const progress = useLoop(spin, DECORATION_MOTION.spin.durationMs);
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${progress.value * 360}deg` }] }));
  const ink = HEX[TEXT_ON[color]];

  return (
    <View
      ref={ref}
      testID={testID}
      accessible
      accessibilityRole="image"
      accessibilityLabel={text}
      style={[{ width: STAMP_SIZE, height: STAMP_SIZE, borderRadius: STAMP_SIZE / 2, borderWidth: 2, borderColor: ink, backgroundColor: HEX[color], overflow: "hidden" }, style]}
    >
      <Animated.View style={[{ flex: 1 }, spin ? spinStyle : null]} {...HIDDEN}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100">
          <Defs>
            <Path id={pathId} d={STAMP_PATH} fill="none" />
          </Defs>
          <SvgText fill={ink} fontFamily={familyOf("display", "bold")} fontSize={10} letterSpacing={2}>
            <TextPath href={`#${pathId}`}>{stampText(text).toUpperCase()}</TextPath>
          </SvgText>
        </Svg>
      </Animated.View>
    </View>
  );
}
