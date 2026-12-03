import { textFieldSoftRecipe } from "@bauhaus/core";
import type { TextFieldOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextFieldBase } from "../../_base/TextField/TextFieldBase";

export type TextFieldSoftProps = TextFieldOwnProps & NativeTextInputExtras;

/** Soft text field. */
export function TextFieldSoft(props: TextFieldSoftProps) {
  return <TextFieldBase {...props} recipe={textFieldSoftRecipe()} />;
}
