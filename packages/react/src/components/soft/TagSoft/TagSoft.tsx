import { TAG_DEFAULTS, tagSoftRecipe } from "@bauhaus/core";
import type { TagSoftOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TagBase } from "../../_base/Tag/TagBase.js";

export type TagSoftProps = ComponentProps<"span"> & Omit<TagSoftOwnProps, "children">;

/** Soft pill label; `tone` encodes status or category. */
export function TagSoft({ tone = TAG_DEFAULTS.soft.tone, ...props }: TagSoftProps) {
  // `inline-block` is web text flow; native lays the tag out as a self-start View.
  const root = cn(toClassName(tagSoftRecipe({ tone }).root), "inline-block");
  return <TagBase {...props} classes={{ root }} />;
}
