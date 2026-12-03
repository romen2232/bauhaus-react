"use client";
import { textFieldSwissRecipe } from "@bauhaus/core";
import { TextFieldBase, type TextFieldBaseProps } from "../../_base/TextField/TextFieldBase.js";
import { textFieldClasses } from "../../_base/Field/text-field-classes.js";

export type TextFieldSwissProps = Omit<TextFieldBaseProps, "classes">;

/** Swiss text field. */
export function TextFieldSwiss(props: TextFieldSwissProps) {
  return <TextFieldBase {...props} classes={textFieldClasses("swiss", textFieldSwissRecipe())} />;
}
