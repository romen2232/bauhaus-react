import { stackCardSwissRecipe } from "@bauhaus/core";
import type { StackCardSwissOwnProps } from "@bauhaus/core";
import { StackCardBase } from "../../_base/StackCard/StackCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type StackCardSwissProps = StackCardSwissOwnProps & NativeViewExtras;

/** Swiss list card with a 2px ink spine; the accent spine is opt-in via `accent`. */
export function StackCardSwiss({ accent, ...props }: StackCardSwissProps) {
  return <StackCardBase {...props} recipe={stackCardSwissRecipe({ accent })} />;
}
