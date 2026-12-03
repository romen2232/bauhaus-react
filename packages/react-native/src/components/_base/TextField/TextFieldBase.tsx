import type { TextFieldOwnProps, TextFieldRecipe } from "@bauhaus/core";
import { inputPropsFor } from "../../../lib/text-input-props";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextInputField } from "./TextInputField";

export type TextFieldBaseProps = TextFieldOwnProps & NativeTextInputExtras & { recipe: TextFieldRecipe };

/** Internal: a single-line input; `type` picks the keyboard. */
export function TextFieldBase({ type = "text", ...props }: TextFieldBaseProps) {
  return <TextInputField {...props} inputProps={inputPropsFor(type)} />;
}
