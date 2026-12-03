import type { StyleProp, ViewStyle } from "react-native";

/** What every native component adds on top of the shared props: a layout hook and a test id. */
export type NativeViewExtras = {
  style?: StyleProp<ViewStyle>;
  testID?: string;
};
