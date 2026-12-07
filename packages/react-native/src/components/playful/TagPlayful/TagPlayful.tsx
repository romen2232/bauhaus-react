import { TAG_DEFAULTS, tagPlayfulRecipe } from "@bauhaus/core";
import type { TagPlayfulOwnProps } from "@bauhaus/core";
import { TagBase } from "../../_base/Tag/TagBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TagPlayfulProps = TagPlayfulOwnProps & NativeViewExtras;

/** Playful solid-colour label: sharp, ink or paper text chosen for contrast. */
export function TagPlayful({ tone, ...rest }: TagPlayfulProps) {
  const { root } = tagPlayfulRecipe({ tone: tone ?? TAG_DEFAULTS.playful.tone });
  return <TagBase {...rest} recipe={root} />;
}
