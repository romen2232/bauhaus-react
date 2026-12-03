import { TAG_DEFAULTS, tagPlayfulRecipe } from "@bauhaus/core";
import type { TagPlayfulOwnProps } from "@bauhaus/core";
import { TagBase } from "../../_base/Tag/TagBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TagPlayfulProps = TagPlayfulOwnProps & NativeViewExtras;

/** Playful solid-colour label: sharp, ink or paper text chosen for contrast. */
export function TagPlayful({ color, ...rest }: TagPlayfulProps) {
  const { root } = tagPlayfulRecipe({ color: color ?? TAG_DEFAULTS.playful.color });
  return <TagBase {...rest} recipe={root} />;
}
