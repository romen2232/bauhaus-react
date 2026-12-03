import { textFieldSwissRecipe } from "@bauhaus/core";
import type { TextFieldOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextFieldBase } from "../../_base/TextField/TextFieldBase";

export type TextFieldSwissProps = TextFieldOwnProps & NativeTextInputExtras;

/** Swiss text field. */
export function TextFieldSwiss(props: TextFieldSwissProps) {
  return <TextFieldBase {...props} recipe={textFieldSwissRecipe()} />;
}
