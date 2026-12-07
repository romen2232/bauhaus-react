import type { SkewBarOwnProps } from "@bauhaus/core";
import { SKEW_DEG, SKEW_SHADOW_OFFSET } from "@bauhaus/core";
import { HEX, TEXT_ON } from "@bauhaus/tokens";
import { text as type } from "@bauhaus/tokens";
import { Text, View } from "react-native";
import { familyOf } from "../../../adapter/style-map";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";

export type SkewBarProps = SkewBarOwnProps & NativeViewExtras & NativeRefExtras;

/** Parallelogram bar with an optional flat offset duplicate behind it (Courageously). Decorative. */
export function SkewBar({ color = "yellow", shadowColor, label, style, testID, ref }: SkewBarProps) {
  const id = (part: string) => (testID ? `${testID}-${part}` : undefined);
  return (
    <View ref={ref} testID={testID} style={[{ alignSelf: "flex-start" }, style]} {...HIDDEN}>
      {shadowColor && (
        <View
          testID={id("shadow")}
          pointerEvents="none"
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            bottom: 0,
            left: 0,
            backgroundColor: HEX[shadowColor],
            transform: [{ translateX: SKEW_SHADOW_OFFSET }, { translateY: SKEW_SHADOW_OFFSET }, { skewX: `${SKEW_DEG}deg` }],
          }}
        />
      )}
      <View testID={id("bar")} style={{ paddingHorizontal: 24, paddingVertical: 8, backgroundColor: HEX[color], transform: [{ skewX: `${SKEW_DEG}deg` }] }}>
        <Text
          style={{
            color: HEX[TEXT_ON[color]],
            fontFamily: familyOf("display", "bold"),
            fontSize: type.lg.size,
            lineHeight: type.lg.line,
            textTransform: "lowercase",
            transform: [{ skewX: `${-SKEW_DEG}deg` }],
          }}
        >
          {label ?? " "}
        </Text>
      </View>
    </View>
  );
}
