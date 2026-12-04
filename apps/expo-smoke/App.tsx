import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import type { ComponentType } from "react";
import { Pressable, ScrollView, StyleSheet, Text, View } from "react-native";
import { CardsScreen } from "./screens/CardsScreen";
import { ChartsScreen } from "./screens/ChartsScreen";
import { ChromeScreen } from "./screens/ChromeScreen";
import { CollectionsScreen } from "./screens/CollectionsScreen";
import { ControlsScreen } from "./screens/ControlsScreen";
import { DecorationsScreen } from "./screens/DecorationsScreen";
import { FormsScreen } from "./screens/FormsScreen";
import { OverlaysScreen } from "./screens/OverlaysScreen";
import { PrimitivesScreen } from "./screens/PrimitivesScreen";

const SCREENS: { name: string; Screen: ComponentType }[] = [
  { name: "Controls", Screen: ControlsScreen },
  { name: "Cards", Screen: CardsScreen },
  { name: "Chrome", Screen: ChromeScreen },
  { name: "Primitives", Screen: PrimitivesScreen },
  { name: "Forms", Screen: FormsScreen },
  { name: "Overlays", Screen: OverlaysScreen },
  { name: "Collections", Screen: CollectionsScreen },
  { name: "Charts", Screen: ChartsScreen },
  { name: "Decorations", Screen: DecorationsScreen },
];

/** Metro smoke fixture: one screen per component group, picked from a tab row. */
export default function App() {
  const [active, setActive] = useState(0);
  const { Screen } = SCREENS[active]!;
  return (
    <View style={styles.root}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsScroll} contentContainerStyle={styles.tabs}>
        {SCREENS.map(({ name }, i) => (
          <Pressable key={name} accessibilityRole="tab" accessibilityState={{ selected: i === active }} onPress={() => setActive(i)} style={[styles.tab, i === active && styles.tabActive]}>
            <Text style={[styles.tabText, i === active && styles.tabTextActive]}>{name}</Text>
          </Pressable>
        ))}
      </ScrollView>
      <ScrollView style={styles.body} contentContainerStyle={styles.screen}>
        <Screen />
      </ScrollView>
      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#f4efe6", paddingTop: 48 },
  tabsScroll: { flexGrow: 0 },
  body: { flex: 1 },
  tabs: { flexDirection: "row", gap: 8, paddingHorizontal: 16, paddingBottom: 8 },
  tab: { paddingVertical: 8, paddingHorizontal: 12, borderWidth: 1, borderColor: "#111" },
  tabActive: { backgroundColor: "#111" },
  tabText: { fontSize: 13, fontWeight: "700", color: "#111" },
  tabTextActive: { color: "#f4efe6" },
  screen: { padding: 24, gap: 24 },
});
