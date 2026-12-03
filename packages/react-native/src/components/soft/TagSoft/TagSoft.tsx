import { TAG_DEFAULTS, tagSoftRecipe } from "@bauhaus/core";
import type { TagSoftOwnProps } from "@bauhaus/core";
import { TagBase } from "../../_base/Tag/TagBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TagSoftProps = TagSoftOwnProps & NativeViewExtras;

/** Soft pill label; `tone` encodes status or category. */
export function TagSoft({ tone, ...rest }: TagSoftProps) {
  const { root } = tagSoftRecipe({ tone: tone ?? TAG_DEFAULTS.soft.tone });
  return <TagBase {...rest} recipe={root} />;
}
