import type { GestureResponderEvent, StyleProp, ViewStyle } from "react-native";

/** What native adds on top of the shared button props: touch handling and layout hooks. */
export type NativeButtonExtras = {
  onPress?: (e: GestureResponderEvent) => void;
  style?: StyleProp<ViewStyle>;
  testID?: string;
  accessibilityLabel?: string;
};
