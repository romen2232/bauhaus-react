import { modalSoftRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { StyleProp, ViewStyle } from "react-native";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalSoftProps = ModalOwnProps & NativeViewExtras & { panelStyle?: StyleProp<ViewStyle>; ref?: ViewRef };

/** Soft modal dialog. */
export function ModalSoft(props: ModalSoftProps) {
  return <ModalBase {...props} look="soft" recipe={modalSoftRecipe()} />;
}
