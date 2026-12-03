import { ButtonPlayful, ButtonSoft, ButtonSwiss } from "bauhaus-react-native";
import { StatusBar } from "expo-status-bar";
import { ScrollView, StyleSheet, Text, View } from "react-native";

const VARIANTS = ["solid", "outline", "color"] as const;

/** Metro smoke screen: every Button look in every variant. */
export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.screen}>
      <Text style={styles.title}>bauhaus-react-native</Text>
      <Section title="Playful">
        {VARIANTS.map((variant) => (
          <ButtonPlayful key={variant} variant={variant}>
            {variant}
          </ButtonPlayful>
        ))}
      </Section>
      <Section title="Soft">
        {VARIANTS.map((variant) => (
          <ButtonSoft key={variant} variant={variant}>
            {variant}
          </ButtonSoft>
        ))}
      </Section>
      <Section title="Swiss">
        {VARIANTS.map((variant) => (
          <ButtonSwiss key={variant} variant={variant}>
            {variant}
          </ButtonSwiss>
        ))}
      </Section>
      <StatusBar style="auto" />
    </ScrollView>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <View style={styles.section}>
      <Text style={styles.heading}>{title}</Text>
      <View style={styles.row}>{children}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { padding: 24, paddingTop: 64, gap: 24, backgroundColor: "#f4efe6" },
  title: { fontSize: 20, fontWeight: "700" },
  section: { gap: 12 },
  heading: { fontSize: 14, fontWeight: "700" },
  row: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
});
