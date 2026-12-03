import type { ContainerOwnProps } from "@bauhaus/core";
import { space } from "@bauhaus/tokens";
import type { ReactNode } from "react";
import { View } from "react-native";
import { labelChildren } from "../../../lib/label-children";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { useIsWide } from "../../../lib/use-is-wide";

/** `as` only picks an HTML element on web; native has no equivalent, so it is accepted and ignored. */
export type ContainerProps = ContainerOwnProps & NativeViewExtras & { children?: ReactNode };

const MAX_WIDTH = 1280; // Tailwind max-w-7xl: 80rem

/** Centered, max-width page container with responsive side gutters. */
export function Container({ children, style, testID }: ContainerProps) {
  const wide = useIsWide();
  return (
    <View
      testID={testID}
      style={[{ width: "100%", maxWidth: MAX_WIDTH, alignSelf: "center", paddingHorizontal: space(wide ? 8 : 4) }, style]}
    >
      {labelChildren(children, null)}
    </View>
  );
}
