import { STACK_CARD_DEFAULTS, stackCardPlayfulRecipe } from "@bauhaus/core";
import type { FillColor } from "@bauhaus/tokens";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardPlayfulProps = Omit<StackCardBaseProps, "classes" | "color"> & { color?: FillColor };

/** List card with a coloured spine along its left edge (Mobile stacked cards). */
export function StackCardPlayful({ color = STACK_CARD_DEFAULTS.playful.color, ...props }: StackCardPlayfulProps) {
  const { root, spine, body, action } = stackCardPlayfulRecipe({ color });
  return (
    <StackCardBase
      {...props}
      classes={{ root: toClassName(root), spine: toClassName(spine), body: toClassName(body), action: toClassName(action) }}
    />
  );
}
