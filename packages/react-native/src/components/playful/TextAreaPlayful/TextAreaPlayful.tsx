import { textAreaPlayfulRecipe } from "@bauhaus/core";
import type { TextAreaOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextAreaBase } from "../../_base/TextArea/TextAreaBase";

export type TextAreaPlayfulProps = TextAreaOwnProps & NativeTextInputExtras;

/** Playful multi-line text field. */
export function TextAreaPlayful(props: TextAreaPlayfulProps) {
  return <TextAreaBase {...props} recipe={textAreaPlayfulRecipe()} />;
}
