import { modalSwissRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { StyleProp, ViewStyle } from "react-native";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalSwissProps = ModalOwnProps & NativeViewExtras & { panelStyle?: StyleProp<ViewStyle>; ref?: ViewRef };

/** Swiss modal dialog. */
export function ModalSwiss(props: ModalSwissProps) {
  return <ModalBase {...props} look="swiss" recipe={modalSwissRecipe()} />;
}
