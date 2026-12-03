"use client";
import { textFieldSoftRecipe } from "@bauhaus/core";
import { TextFieldBase, type TextFieldBaseProps } from "../../_base/TextField/TextFieldBase.js";
import { textFieldClasses } from "../../_base/Field/text-field-classes.js";

export type TextFieldSoftProps = Omit<TextFieldBaseProps, "classes">;

/** Soft text field. */
export function TextFieldSoft(props: TextFieldSoftProps) {
  return <TextFieldBase {...props} classes={textFieldClasses("soft", textFieldSoftRecipe())} />;
}
