import { TAG_DEFAULTS, tagPlayfulRecipe } from "@bauhaus/core";
import type { TagPlayfulOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TagBase } from "../../_base/Tag/TagBase.js";

export type TagPlayfulProps = ComponentProps<"span"> & Omit<TagPlayfulOwnProps, "children">;

/** Solid color label. */
export function TagPlayful({ color = TAG_DEFAULTS.playful.color, ...props }: TagPlayfulProps) {
  // `inline-block` is web text flow; native lays the tag out as a self-start View.
  const root = cn(toClassName(tagPlayfulRecipe({ color }).root), "inline-block");
  return <TagBase {...props} classes={{ root }} />;
}
