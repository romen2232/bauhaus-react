import { STACK_CARD_DEFAULTS, stackCardPlayfulRecipe } from "@bauhaus/core";
import type { StackCardPlayfulOwnProps } from "@bauhaus/core";
import { StackCardBase } from "../../_base/StackCard/StackCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type StackCardPlayfulProps = StackCardPlayfulOwnProps & NativeViewExtras;

/** List card with a coloured spine along its left edge. */
export function StackCardPlayful({ color, ...rest }: StackCardPlayfulProps) {
  return <StackCardBase {...rest} recipe={stackCardPlayfulRecipe({ color: color ?? STACK_CARD_DEFAULTS.playful.color })} />;
}
