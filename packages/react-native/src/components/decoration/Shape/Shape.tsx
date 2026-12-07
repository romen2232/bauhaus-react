import type { ShapeOwnProps } from "@bauhaus/core";
import { DECORATION_MOTION, ROTATE_DEG, SHAPE_PATHS } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { useId, useState } from "react";
import { View, type LayoutChangeEvent } from "react-native";
import Animated, { useAnimatedStyle } from "react-native-reanimated";
import Svg, { ClipPath, Defs, G, Path, Rect } from "react-native-svg";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { useLoop } from "../../../lib/use-loop";
import { PatternFill } from "../_shared/PatternFill";

export type ShapeProps = ShapeOwnProps & NativeViewExtras & NativeRefExtras;

/** Bauhaus primitive shape. Fills its parent; size it with `style`. */
export function Shape({ kind, color = "red", rotate = 0, spin = false, fill = "solid", pattern = "hatch-vertical", style, testID, ref }: ShapeProps) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const progress = useLoop(spin, DECORATION_MOTION.spin.durationMs);
  const spinStyle = useAnimatedStyle(() => ({ transform: [{ rotate: `${progress.value * 360}deg` }] }));
  const [size, setSize] = useState(0);
  const t = (part: string) => (testID ? `${testID}-${part}` : undefined);
  // Keeps pattern tiles the size they are on web (px) inside the 100-unit viewBox.
  const scale = size > 0 ? 100 / size : 1;

  return (
    <View
      ref={ref}
      testID={testID}
      onLayout={(e: LayoutChangeEvent) => setSize(e.nativeEvent.layout.width)}
      style={[{ width: "100%", height: "100%", transform: [{ rotate: `${ROTATE_DEG[rotate]}deg` }] }, style]}
      {...HIDDEN}
    >
      <Animated.View style={[{ flex: 1 }, spin ? spinStyle : null]}>
        <Svg width="100%" height="100%" viewBox="0 0 100 100" style={{ overflow: "visible" }}>
          {fill === "solid" && <Path testID={t("path")} d={SHAPE_PATHS[kind]} fill={HEX[color]} />}
          {fill === "outline" && (
            <Path testID={t("path")} d={SHAPE_PATHS[kind]} fill="none" stroke={HEX[color]} strokeWidth={2} vectorEffect="non-scaling-stroke" />
          )}
          {fill === "pattern" && (
            <>
              <Defs>
                <ClipPath id={`bh-clip-${id}`}>
                  <Path testID={t("clip-path")} d={SHAPE_PATHS[kind]} />
                </ClipPath>
              </Defs>
              <PatternFill id={`bh-shape-pattern-${id}`} kind={pattern} color={HEX[color]} scale={scale} testID={t("pattern")} />
              <G clipPath={`url(#bh-clip-${id})`}>
                <Rect x={0} y={0} width={100} height={100} fill={`url(#bh-shape-pattern-${id})`} />
              </G>
            </>
          )}
        </Svg>
      </Animated.View>
    </View>
  );
}
