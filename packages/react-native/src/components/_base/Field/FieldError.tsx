import type { ReactNode } from "react";
import { Text, View } from "react-native";
import { useGroundText } from "../../../lib/ground";
import type { StyleSet } from "./style-set";

export type FieldErrorProps = {
  styles: { error: StyleSet; errorMarker: StyleSet };
  /** Draws the marker bar the look defines. It is hidden from accessibility. */
  marker?: boolean;
  children?: ReactNode;
};

const isEmpty = (children: ReactNode) => children === undefined || children === null || children === false || children === "";

/** Internal: the error text, announced politely when it appears. Render it only while the field is invalid. */
export function FieldError({ styles, marker, children }: FieldErrorProps) {
  const ground = useGroundText();
  if (isEmpty(children)) return null;
  return (
    <View style={styles.error.container}>
      {marker ? (
        <View
          testID="field-error-marker"
          accessibilityElementsHidden
          importantForAccessibility="no-hide-descendants"
          style={styles.errorMarker.container}
        />
      ) : null}
      <Text accessibilityLiveRegion="polite" style={[ground, styles.error.label]}>
        {children}
      </Text>
    </View>
  );
}
