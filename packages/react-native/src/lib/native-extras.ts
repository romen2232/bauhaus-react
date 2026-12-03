import type { ComponentRef, Ref } from "react";
import type { StyleProp, TextStyle, View, ViewStyle } from "react-native";

/** A ref to a native `View`. */
export type ViewRef = Ref<ComponentRef<typeof View>>;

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

/** Extras for text inputs: `style` is the field's outer wrapper, `inputStyle` the input itself. */
export type NativeTextInputExtras = NativeViewExtras & {
  inputStyle?: StyleProp<TextStyle>;
};
