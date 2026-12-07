import { STACK_CARD_DEFAULTS, stackCardPlayfulRecipe } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardPlayfulProps = Omit<StackCardBaseProps, "classes"> & {
  /** Spine colour. Defaults to red. */
  tone?: FillColor;
  /** @deprecated Renamed to `tone` in 1.0. */
  color?: never;
};

/** List card with a coloured spine along its left edge (Mobile stacked cards). */
export function StackCardPlayful({ tone = STACK_CARD_DEFAULTS.playful.tone, ...props }: StackCardPlayfulProps) {
  const { root, spine, body, action } = stackCardPlayfulRecipe({ tone });
  return (
    <StackCardBase
      {...props}
      classes={{ root: toClassName(root), spine: toClassName(spine), body: toClassName(body), action: toClassName(action) }}
    />
  );
}
