import type { ReactNode } from "react";
import { Text } from "react-native";
import type { StyleSet } from "./style-set";

export type FieldDescriptionProps = { styles: StyleSet; children?: ReactNode };

const isEmpty = (children: ReactNode) => children === undefined || children === null || children === false || children === "";

/** Internal: help text. Its content also reaches screen readers through the input's `accessibilityHint`. */
export function FieldDescription({ styles, children }: FieldDescriptionProps) {
  if (isEmpty(children)) return null;
  return <Text style={styles.label}>{children}</Text>;
}
