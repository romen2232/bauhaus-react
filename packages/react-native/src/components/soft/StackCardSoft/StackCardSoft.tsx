import { STACK_CARD_DEFAULTS, stackCardSoftRecipe } from "@bauhaus/core";
import type { StackCardSoftOwnProps } from "@bauhaus/core";
import { StackCardBase } from "../../_base/StackCard/StackCardBase";
import type { NativeViewExtras } from "../../../lib/native-extras";

export type StackCardSoftProps = StackCardSoftOwnProps & NativeViewExtras;

/** Soft list card with a tone spine along its left edge. */
export function StackCardSoft({ tone, ...rest }: StackCardSoftProps) {
  return <StackCardBase {...rest} recipe={stackCardSoftRecipe({ tone: tone ?? STACK_CARD_DEFAULTS.soft.tone })} />;
}
