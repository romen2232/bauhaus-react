import type { StackCardSoftOwnProps } from "@bauhaus/core";
import { STACK_CARD_DEFAULTS, stackCardSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardSoftProps = Omit<StackCardBaseProps, "classes"> & Pick<StackCardSoftOwnProps, "tone">;

/** Soft list card with a tone spine along its left edge. */
export function StackCardSoft({ tone = STACK_CARD_DEFAULTS.soft.tone, ...props }: StackCardSoftProps) {
  const { root, spine, body, action } = stackCardSoftRecipe({ tone });
  return (
    <StackCardBase
      {...props}
      classes={{ root: toClassName(root), spine: toClassName(spine), body: toClassName(body), action: toClassName(action) }}
    />
  );
}
