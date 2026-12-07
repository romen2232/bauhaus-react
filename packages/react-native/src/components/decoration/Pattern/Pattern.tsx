import type { PatternOwnProps } from "@bauhaus/core";
import { HEX } from "@bauhaus/tokens";
import { useId } from "react";
import { View } from "react-native";
import Svg, { Rect } from "react-native-svg";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { PatternFill } from "../_shared/PatternFill";

export type PatternProps = PatternOwnProps & NativeViewExtras & NativeRefExtras;

/** Decorative fill pattern (hatching, checker, grid paper, halftone, print grain). Fills its parent; size it with `style`. */
export function Pattern({ kind, color = "ink", style, testID, ref }: PatternProps) {
  // useId output can contain characters that break url(#id) references; keep it alphanumeric.
  const id = `bh-pattern-${useId().replace(/[^a-zA-Z0-9]/g, "")}`;
  return (
    <View ref={ref} testID={testID} style={[{ width: "100%", height: "100%" }, style]} {...HIDDEN}>
      <Svg width="100%" height="100%">
        <PatternFill id={id} kind={kind} color={HEX[color]} testID={testID} />
        <Rect testID={testID ? `${testID}-fill` : undefined} x={0} y={0} width="100%" height="100%" fill={`url(#${id})`} />
      </Svg>
    </View>
  );
}
