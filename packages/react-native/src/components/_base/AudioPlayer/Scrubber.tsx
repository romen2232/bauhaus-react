import { NATIVE_SEEK_STEP, SEEK_LABEL } from "@bauhaus/core";
import { useState } from "react";
import { View, type AccessibilityActionEvent, type GestureResponderEvent, type LayoutChangeEvent, type ViewStyle } from "react-native";

export type ScrubberStyles = { scrubber: ViewStyle; track: ViewStyle; trackLine: ViewStyle; thumb: ViewStyle };

export type ScrubberProps = {
  value: number;
  max: number;
  elapsed: string;
  total: string;
  onSeek: (seconds: number) => void;
  styles: ScrubberStyles;
  testID?: string;
};

const num = (n: unknown) => (typeof n === "number" ? n : 0);

/**
 * Internal: the seek control. One adjustable element for screen readers (swipe up or down seeks by
 * `NATIVE_SEEK_STEP`); touch uses the responder system, so no gesture library is needed.
 * `onSeek` clamps and ignores seeks while the duration is unknown.
 */
export function Scrubber({ value, max, elapsed, total, onSeek, styles, testID }: ScrubberProps) {
  const [width, setWidth] = useState(0);
  const percent = max > 0 ? (value / max) * 100 : 0;
  const trackHeight = num(styles.track.height);
  const thumbSize = num(styles.thumb.width);
  const lineHeight = num(styles.trackLine.height);

  const seekAt = (e: GestureResponderEvent) => {
    if (width > 0 && max > 0) onSeek((e.nativeEvent.locationX / width) * max);
  };
  const onAction = (e: AccessibilityActionEvent) => {
    if (e.nativeEvent.actionName === "increment") onSeek(value + NATIVE_SEEK_STEP);
    if (e.nativeEvent.actionName === "decrement") onSeek(value - NATIVE_SEEK_STEP);
  };

  return (
    <View
      style={styles.scrubber}
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={SEEK_LABEL}
      accessibilityValue={{ min: 0, max, now: value, text: `${elapsed} of ${total}` }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={onAction}
    >
      <View
        testID={testID ? `${testID}-track` : undefined}
        style={styles.track}
        onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
        onStartShouldSetResponder={() => true}
        onResponderGrant={seekAt}
        onResponderMove={seekAt}
        onResponderTerminationRequest={() => false}
      >
        <View pointerEvents="none" style={[styles.trackLine, { position: "absolute", left: 0, right: 0, top: (trackHeight - lineHeight) / 2 }]} />
        <View
          pointerEvents="none"
          style={[styles.thumb, { position: "absolute", left: `${percent}%`, marginLeft: -thumbSize / 2, top: (trackHeight - thumbSize) / 2 }]}
        />
      </View>
    </View>
  );
}
