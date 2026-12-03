import type { OverlayMotion } from "@bauhaus/core";
import { useEffect, type ReactNode } from "react";
import { Modal, Pressable, StyleSheet, View, type StyleProp, type ViewStyle } from "react-native";
import Animated, { useAnimatedStyle, useSharedValue, withTiming } from "react-native-reanimated";
import { HIDDEN } from "../../../lib/a11y";
import { useExitPresence } from "../../../lib/use-exit-presence";

export type NativeOverlayProps = {
  isOpen: boolean;
  /** Android back. Always forwarded, whatever the dialog role. */
  onRequestClose: () => void;
  /** A press on the scrim. Omit it and the scrim ignores presses. */
  onScrimPress?: () => void;
  motion: OverlayMotion;
  reducedMotion: boolean;
  scrimStyle?: StyleProp<ViewStyle>;
  panelStyle?: StyleProp<ViewStyle>;
  /** Fills the screen: no scrim, the panel is the whole overlay. */
  fullScreen?: boolean;
  accessibilityLabel: string;
  testID?: string;
  children: ReactNode;
};

/**
 * Internal: the one native overlay behind Modal and MenuOverlay. A transparent RN `Modal` holds a scrim and an
 * animated panel; it stays mounted for the exit animation and unmounts at once with reduced motion.
 */
export function NativeOverlay({
  isOpen,
  onRequestClose,
  onScrimPress,
  motion,
  reducedMotion,
  scrimStyle,
  panelStyle,
  fullScreen,
  accessibilityLabel,
  testID,
  children,
}: NativeOverlayProps) {
  const duration = reducedMotion ? 0 : motion.durationMs;
  const { mounted } = useExitPresence(isOpen, duration);
  const progress = useSharedValue(isOpen ? 1 : 0);
  useEffect(() => {
    progress.value = withTiming(isOpen ? 1 : 0, { duration });
  }, [isOpen, duration, progress]);
  const animated = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: (1 - progress.value) * motion.fromY }],
  }));
  if (!mounted) return null;
  return (
    <Modal transparent animationType="none" statusBarTranslucent visible onRequestClose={onRequestClose}>
      <View testID={testID} style={[styles.fill, fullScreen ? undefined : styles.center]}>
        {fullScreen ? null : <Pressable testID={testID ? `${testID}-scrim` : undefined} {...HIDDEN} onPress={onScrimPress} style={[StyleSheet.absoluteFill, scrimStyle]} />}
        <Animated.View
          testID={testID ? `${testID}-panel` : undefined}
          accessibilityViewIsModal
          accessibilityLabel={accessibilityLabel}
          style={[fullScreen ? styles.fill : styles.panel, panelStyle, animated]}
        >
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  fill: { flex: 1 },
  center: { alignItems: "center", justifyContent: "center", padding: 16 },
  panel: { width: "100%", maxHeight: "100%" },
});
