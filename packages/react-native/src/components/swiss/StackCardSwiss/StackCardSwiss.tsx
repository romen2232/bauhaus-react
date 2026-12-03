import { stackCardSwissRecipe } from "@bauhaus/core";
import type { StackCardSwissOwnProps } from "@bauhaus/core";
import { StackCardBase } from "../../_base/StackCard/StackCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type StackCardSwissProps = StackCardSwissOwnProps & NativeViewExtras;

/** Swiss list card with one 2px accent spine. */
export function StackCardSwiss(props: StackCardSwissProps) {
  return <StackCardBase {...props} recipe={stackCardSwissRecipe()} />;
}
