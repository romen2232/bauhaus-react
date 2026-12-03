import { topBarSwissRecipe } from "@bauhaus/core";
import type { TopBarOwnProps } from "@bauhaus/core";
import { TopBarBase } from "../../_base/TopBar/TopBarBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type TopBarSwissProps = TopBarOwnProps & NativeViewExtras;

/** Swiss site header. `meta` shows from the md width. */
export function TopBarSwiss(props: TopBarSwissProps) {
  return <TopBarBase {...props} recipe={topBarSwissRecipe()} />;
}
