import type { ModalNativeExtras } from "../../_base/Modal/ModalBase";
import { modalPlayfulRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalPlayfulProps = ModalOwnProps & NativeViewExtras & ModalNativeExtras;

/** Playful modal dialog. */
export function ModalPlayful(props: ModalPlayfulProps) {
  return <ModalBase {...props} look="playful" recipe={modalPlayfulRecipe()} />;
}
