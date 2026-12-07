import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";

/** What native adds on top of the shared button props: touch handling and layout hooks. */
export type NativeButtonExtras = {
  /** Called on press, before `href` (if any) is opened. Not called while disabled. */
  onPress?: (e: GestureResponderEvent) => void;
  /** Layout style of the outermost view (margins, flex, width). */
  style?: StyleProp<ViewStyle>;
  /** Id for tests. */
  testID?: string;
  /** Overrides what screen readers announce for the button. Icon buttons announce `aria-label` when it is omitted. */
  accessibilityLabel?: string;
};
