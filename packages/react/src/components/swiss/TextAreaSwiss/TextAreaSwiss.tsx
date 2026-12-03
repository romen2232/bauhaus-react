"use client";
import { textAreaSwissRecipe } from "@bauhaus/core";
import { TextAreaBase, type TextAreaBaseProps } from "../../_base/TextArea/TextAreaBase.js";
import { textAreaClasses } from "../../_base/Field/text-field-classes.js";

export type TextAreaSwissProps = Omit<TextAreaBaseProps, "classes">;

/** Swiss multi-line text field. */
export function TextAreaSwiss(props: TextAreaSwissProps) {
  return <TextAreaBase {...props} classes={textAreaClasses("swiss", textAreaSwissRecipe())} />;
}
