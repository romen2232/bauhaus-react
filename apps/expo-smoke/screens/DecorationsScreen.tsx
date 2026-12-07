import { Composition, KineticRule, Pattern, Ribbon, Shape, ShapeMosaic, SkewBar, Stamp } from "bauhaus-react-native";
import { StyleSheet, View } from "react-native";
import { Section, Stack } from "./shared";

const KINDS = ["circle", "quarter", "half", "triangle", "square", "bar"] as const;
const PATTERNS = ["hatch-vertical", "hatch-horizontal", "checker", "grid-paper", "halftone", "grain"] as const;
const ANGLES = [-12, -6, 6, 12] as const;

/** Decorations size from `style` and fill their parent, so every sample sits in a sized box. */
const Box = ({ size = 72, children }: { size?: number; children: React.ReactNode }) => <View style={{ width: size, height: size }}>{children}</View>;

export function DecorationsScreen() {
  return (
    <>
      <Section title="Shape solid">
        {KINDS.map((kind) => (
          <Box key={kind}><Shape kind={kind} color="blue" /></Box>
        ))}
      </Section>
      <Section title="Shape outline">
        {KINDS.map((kind) => (
          <Box key={kind}><Shape kind={kind} color="red" fill="outline" /></Box>
        ))}
      </Section>
      <Section title="Shape pattern, rotated, spinning">
        {KINDS.map((kind) => (
          <Box key={kind}><Shape kind={kind} color="navy" fill="pattern" pattern="checker" /></Box>
        ))}
        <Box><Shape kind="triangle" rotate={270} color="orange" /></Box>
        <Box><Shape kind="bar" spin color="ink" /></Box>
      </Section>
      <Section title="Pattern">
        {PATTERNS.map((kind) => (
          <Box key={kind}><Pattern kind={kind} color="ink" /></Box>
        ))}
      </Section>
      <Stack title="Ribbon">
        {ANGLES.map((angle) => (
          <View key={angle} style={styles.ribbon}><Ribbon text="Bauhaus" angle={angle} color="yellow" /></View>
        ))}
      </Stack>
      <Section title="Stamp and SkewBar">
        <Stamp text="Since 1919" color="yellow" spin />
        <Stamp text="Weimar Dessau Berlin" color="red" />
        <SkewBar label="New" color="orange" shadowColor="ink" />
        <SkewBar label="Plain" color="sky" />
      </Section>
      <Stack title="KineticRule">
        <KineticRule color="red" />
      </Stack>
      <Section title="ShapeMosaic and Composition">
        <Box size={180}>
          <ShapeMosaic
            cols={3}
            tiles={[
              { kind: "circle", color: "red" },
              { kind: "square", color: "blue", background: "yellow" },
              { kind: "triangle", color: "ink", rotate: 90 },
              { kind: "quarter", color: "navy" },
              { kind: "half", color: "pink" },
              { kind: "bar", color: "orange", background: "ink" },
            ]}
          />
        </Box>
        <Box size={180}>
          <Composition
            cols={3}
            rows={2}
            cells={[
              { col: 1, row: 1, node: <Shape kind="circle" color="red" /> },
              { col: 2, row: 1, colSpan: 2, node: <Pattern kind="hatch-vertical" color="blue" /> },
              { col: 1, row: 2, colSpan: 2, node: <Shape kind="bar" color="ink" /> },
              { col: 3, row: 2, node: <Shape kind="triangle" color="yellow" /> },
            ]}
          />
        </Box>
      </Section>
    </>
  );
}

const styles = StyleSheet.create({ ribbon: { width: "100%", height: 96 } });
