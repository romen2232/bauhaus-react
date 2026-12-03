import { tagSwissRecipe } from "@bauhaus/core";
import type { TagSwissOwnProps } from "@bauhaus/core";
import { TagBase } from "../../_base/Tag/TagBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TagSwissProps = TagSwissOwnProps & NativeViewExtras;

/** Swiss outlined uppercase micro label. */
export function TagSwiss(rest: TagSwissProps) {
  const { root } = tagSwissRecipe();
  return <TagBase {...rest} recipe={root} />;
}
