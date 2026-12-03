import type { ReactNode } from "react";
import { StyleSheet, Text, View } from "react-native";

/** Titled block used by every fixture screen. */
export function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <View style={styles.row}>{children}</View>
    </View>
  );
}

/** Same as Section but children stack vertically at full width. */
export function Stack({ title, children }: { title: string; children: ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <View style={styles.column}>{children}</View>
    </View>
  );
}

export const PLACEHOLDER_IMAGE = "https://placehold.co/400x300/png";

export const styles = StyleSheet.create({
  section: { gap: 12 },
  heading: { fontSize: 14, fontWeight: "700" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 12, alignItems: "center" },
  column: { gap: 12 },
});
