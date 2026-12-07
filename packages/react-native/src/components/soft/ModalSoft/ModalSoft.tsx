import type { ModalNativeExtras } from "../../_base/Modal/ModalBase";
import { modalSoftRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalSoftProps = ModalOwnProps & NativeViewExtras & ModalNativeExtras;

/** Soft modal dialog. */
export function ModalSoft(props: ModalSoftProps) {
  return <ModalBase {...props} look="soft" recipe={modalSoftRecipe()} />;
}
