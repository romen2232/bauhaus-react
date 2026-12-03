"use client";
import { textAreaPlayfulRecipe } from "@bauhaus/core";
import { TextAreaBase, type TextAreaBaseProps } from "../../_base/TextArea/TextAreaBase.js";
import { textAreaClasses } from "../../_base/Field/text-field-classes.js";

export type TextAreaPlayfulProps = Omit<TextAreaBaseProps, "classes">;

/** Playful multi-line text field. */
export function TextAreaPlayful(props: TextAreaPlayfulProps) {
  return <TextAreaBase {...props} classes={textAreaClasses("playful", textAreaPlayfulRecipe())} />;
}
