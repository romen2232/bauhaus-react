import { tagSwissRecipe } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { TagBase } from "../../_base/Tag/TagBase.js";

export type TagSwissProps = ComponentProps<"span">;

/** Swiss outlined uppercase micro label. */
export function TagSwiss(props: TagSwissProps) {
  // `inline-block` is web text flow; native lays the tag out as a self-start View.
  const root = cn(toClassName(tagSwissRecipe().root), "inline-block");
  return <TagBase {...props} classes={{ root }} />;
}
