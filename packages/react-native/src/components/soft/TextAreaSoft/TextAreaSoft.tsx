import { textAreaSoftRecipe } from "@bauhaus/core";
import type { TextAreaOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextAreaBase } from "../../_base/TextArea/TextAreaBase";

export type TextAreaSoftProps = TextAreaOwnProps & NativeTextInputExtras;

/** Soft multi-line text field. */
export function TextAreaSoft(props: TextAreaSoftProps) {
  return <TextAreaBase {...props} recipe={textAreaSoftRecipe()} />;
}
