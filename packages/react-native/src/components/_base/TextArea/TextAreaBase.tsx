import type { TextAreaOwnProps, TextAreaRecipe } from "@bauhaus/core";
import type { NativeTextInputExtras } from "../../../lib/native-extras";
import { TextInputField } from "../TextField/TextInputField";

export type TextAreaBaseProps = TextAreaOwnProps & NativeTextInputExtras & { recipe: TextAreaRecipe };

/** Internal: a multi-line input that is at least `rows` lines tall. */
export function TextAreaBase({ rows = 3, recipe, ...props }: TextAreaBaseProps) {
  const { textarea, ...rest } = recipe;
  return <TextInputField {...props} recipe={{ ...rest, input: textarea }} rows={rows} inputProps={{ multiline: true, numberOfLines: rows }} />;
}
