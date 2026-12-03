"use client";
import { textFieldPlayfulRecipe } from "@bauhaus/core";
import { TextFieldBase, type TextFieldBaseProps } from "../../_base/TextField/TextFieldBase.js";
import { textFieldClasses } from "../../_base/Field/text-field-classes.js";

export type TextFieldPlayfulProps = Omit<TextFieldBaseProps, "classes">;

/** Playful text field. */
export function TextFieldPlayful(props: TextFieldPlayfulProps) {
  return <TextFieldBase {...props} classes={textFieldClasses("playful", textFieldPlayfulRecipe())} />;
}
