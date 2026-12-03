import { topBarPlayfulRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import { TopBarBase } from "../../_base/TopBar/TopBarBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TopBarPlayfulProps = TopBarOwnProps & NativeViewExtras;

/** Playful site header. `meta` shows from the md width. */
export function TopBarPlayful(props: TopBarPlayfulProps) {
  return <TopBarBase {...props} recipe={topBarPlayfulRecipe()} />;
}
