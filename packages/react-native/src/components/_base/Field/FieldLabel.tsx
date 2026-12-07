import type { ReactNode } from "react";
import { Text } from "react-native";
import { useGroundText } from "../../../lib/ground";
import type { StyleSet } from "./style-set";

export type FieldLabelProps = {
  styles: { label: StyleSet; required: StyleSet };
  /** Renders nothing visible. The input still carries the label as its accessible name. */
  hideLabel?: boolean;
  isRequired?: boolean;
  children: ReactNode;
};

/** Internal: the field label. The required marker shares the label's text so it is part of the accessible name. */
export function FieldLabel({ styles, hideLabel, isRequired, children }: FieldLabelProps) {
  const ground = useGroundText();
  if (hideLabel) return null;
  return (
    <Text style={[ground, styles.label.label]}>
      {children}
      {isRequired ? <Text style={styles.required.label}> (required)</Text> : null}
    </Text>
  );
}
