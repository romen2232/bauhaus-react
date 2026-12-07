import type { StackCardSwissOwnProps } from "@bauhaus/core";
import { stackCardSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardSwissProps = Omit<StackCardBaseProps, "classes"> & Pick<StackCardSwissOwnProps, "accent">;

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
