import { textFieldPlayfulRecipe } from "@bauhaus/core";
import type { TextFieldOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextFieldBase } from "../../_base/TextField/TextFieldBase";

export type TextFieldPlayfulProps = TextFieldOwnProps & NativeTextInputExtras;

/** Playful text field. */
export function TextFieldPlayful(props: TextFieldPlayfulProps) {
  return <TextFieldBase {...props} recipe={textFieldPlayfulRecipe()} />;
}
