import type { ModalNativeExtras } from "../../_base/Modal/ModalBase";
import { modalSwissRecipe } from "@bauhaus/core";
import type { ModalOwnProps } from "@bauhaus/core";
import type { NativeViewExtras } from "../../../lib/native-extras";
import { ModalBase } from "../../_base/Modal/ModalBase";

export type ModalSwissProps = ModalOwnProps & NativeViewExtras & ModalNativeExtras;

/** Swiss modal dialog. */
export function ModalSwiss(props: ModalSwissProps) {
  return <ModalBase {...props} look="swiss" recipe={modalSwissRecipe()} />;
}
