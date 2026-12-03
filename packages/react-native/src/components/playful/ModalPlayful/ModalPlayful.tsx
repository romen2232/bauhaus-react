import { modalPlayfulRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { StyleProp, ViewStyle } from "react-native";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalPlayfulProps = ModalOwnProps & NativeViewExtras & { panelStyle?: StyleProp<ViewStyle>; ref?: ViewRef };

/** Playful modal dialog. */
export function ModalPlayful(props: ModalPlayfulProps) {
  return <ModalBase {...props} look="playful" recipe={modalPlayfulRecipe()} />;
}
