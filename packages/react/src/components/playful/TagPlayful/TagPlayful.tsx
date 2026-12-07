import { TAG_DEFAULTS, tagPlayfulRecipe } from "@bauhaus/core";
import type { TagPlayfulOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TagBase } from "../../_base/Tag/TagBase.js";

export type TagPlayfulProps = ComponentProps<"span"> & Omit<TagPlayfulOwnProps, "children">;

/** Solid color label. */
export function TagPlayful({ tone = TAG_DEFAULTS.playful.tone, ...props }: TagPlayfulProps) {
  // `inline-block` is web text flow; native lays the tag out as a self-start View.
  const root = cn(toClassName(tagPlayfulRecipe({ tone }).root), "inline-block");
  return <TagBase {...props} classes={{ root }} />;
}
