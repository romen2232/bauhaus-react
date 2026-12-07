import type { ComponentRef, ReactNode, Ref } from "react";
import type { GestureResponderEvent, StyleProp, TextStyle, View, ViewStyle } from "react-native";

/** A ref to a native `View`. */
export type ViewRef = Ref<ComponentRef<typeof View>>;

/** What every native component adds on top of the shared props: a layout hook and a test id. */
export type NativeViewExtras = {
  /** Layout style of the outermost view (margins, flex, width). The look's own styling is not meant to be overridden. */
  style?: StyleProp<ViewStyle>;
  /** Id for tests. Some components derive more ids from it for their parts. */
  testID?: string;
};

/** Extras for components that render as inline `Text`, so their style is a text style. */
export type NativeTextExtras = {
  /** Text style merged after the component's own, for layout and type overrides. */
  style?: StyleProp<TextStyle>;
  /** Id for tests. */
  testID?: string;
};

/** Extras for text inputs: `style` is the field's outer wrapper, `inputStyle` the input itself. */
export type NativeTextInputExtras = NativeViewExtras & {
  /** Style of the `TextInput` itself; `style` places the whole field. */
  inputStyle?: StyleProp<TextStyle>;
};

/** Native-only props of the pressable links. */
export type NativeLinkExtras = {
  /** Called on press, before `href` is opened with `Linking`. Use it for in-app navigation or analytics. */
  onPress?: (e: GestureResponderEvent) => void;
  /** Overrides what screen readers announce for the link. */
  accessibilityLabel?: string;
};

/** The ref of components whose root is a `View`. */
export type NativeRefExtras = {
  /** The component's root `View`, for measuring or focusing it. */
  ref?: ViewRef;
};

/** Children of the layout and text primitives. */
export type NativeChildren = {
  /** Content rendered inside the component. */
  children?: ReactNode;
};
