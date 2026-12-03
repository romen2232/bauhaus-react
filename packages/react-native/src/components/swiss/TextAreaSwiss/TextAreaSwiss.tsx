import { textAreaSwissRecipe } from "@bauhaus/core";
import type { TextAreaOwnProps } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextAreaBase } from "../../_base/TextArea/TextAreaBase";

export type TextAreaSwissProps = TextAreaOwnProps & NativeTextInputExtras;

/** Swiss multi-line text field. */
export function TextAreaSwiss(props: TextAreaSwissProps) {
  return <TextAreaBase {...props} recipe={textAreaSwissRecipe()} />;
}
