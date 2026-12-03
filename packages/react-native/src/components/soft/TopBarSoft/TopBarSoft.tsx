import { topBarSoftRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import { TopBarBase } from "../../_base/TopBar/TopBarBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TopBarSoftProps = TopBarOwnProps & NativeViewExtras;

/** Soft site header. `meta` shows from the md width. */
export function TopBarSoft(props: TopBarSoftProps) {
  return <TopBarBase {...props} recipe={topBarSoftRecipe()} />;
}
