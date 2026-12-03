import type { StyleProp, TextStyle, ViewStyle } from "react-native";

/** What every native component adds on top of the shared props: a layout hook and a test id. */
export type NativeViewExtras = {
  style?: StyleProp<ViewStyle>;
  testID?: string;
};

/** Extras for components that render as inline `Text`, so their style is a text style. */
export type NativeTextExtras = {
  style?: StyleProp<TextStyle>;
  testID?: string;
};
