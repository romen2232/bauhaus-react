import type { RibbonOwnProps } from "@bauhaus/core";
import { RIBBON_DEG, ribbonText } from "@bauhaus/core";
import { HEX, TEXT_ON } from "@bauhaus/tokens";
import { text } from "@bauhaus/tokens";
import { Text, View } from "react-native";
import { familyOf } from "../../../adapter/style-map";
import { HIDDEN } from "../../../lib/a11y";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";

export type RibbonProps = RibbonOwnProps & NativeViewExtras & NativeRefExtras;

/** Diagonal band of repeated text across its parent (Courageously, constructivist gesture). Decorative; at least 96px high, size it with `style`. */
export function Ribbon({ text: label, angle = -12, color = "red", style, testID, ref }: RibbonProps) {
  return (
    <View ref={ref} testID={testID} style={[{ width: "100%", height: "100%", minHeight: 96, overflow: "hidden", justifyContent: "center", alignItems: "center" }, style]} {...HIDDEN}>
      <View
        testID={testID ? `${testID}-band` : undefined}
        style={{ width: "200%", paddingVertical: 12, backgroundColor: HEX[color], transform: [{ rotate: `${RIBBON_DEG[angle]}deg` }] }}
      >
        <Text
          numberOfLines={1}
          ellipsizeMode="clip"
          style={{ color: HEX[TEXT_ON[color]], fontFamily: familyOf("display", "bold"), fontSize: text.lg.size, lineHeight: text.lg.line, textTransform: "uppercase" }}
        >
          {ribbonText(label)}
        </Text>
      </View>
    </View>
  );
}
