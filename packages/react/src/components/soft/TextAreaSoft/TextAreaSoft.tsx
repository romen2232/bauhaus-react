"use client";
import { textAreaSoftRecipe } from "@bauhaus/core";
import { TextAreaBase, type TextAreaBaseProps } from "../../_base/TextArea/TextAreaBase.js";
import { textAreaClasses } from "../../_base/Field/text-field-classes.js";

export type TextAreaSoftProps = Omit<TextAreaBaseProps, "classes">;

/** Soft multi-line text field. */
export function TextAreaSoft(props: TextAreaSoftProps) {
  return <TextAreaBase {...props} classes={textAreaClasses("soft", textAreaSoftRecipe())} />;
}
