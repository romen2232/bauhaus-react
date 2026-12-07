import { stackCardSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardSwissProps = Omit<StackCardBaseProps, "classes"> & {
  /** Draw the spine in the Swiss accent instead of ink. Use it for at most one card per view. */
  accent?: boolean;
};

/** Swiss list card with a 2px ink spine; the accent spine is opt-in via `accent`. */
export function StackCardSwiss({ accent = false, ...props }: StackCardSwissProps) {
  const { root, spine, body, action } = stackCardSwissRecipe({ accent });
  return (
    <StackCardBase
      {...props}
      classes={{ root: toClassName(root), spine: toClassName(spine), body: toClassName(body), action: toClassName(action) }}
    />
  );
}
