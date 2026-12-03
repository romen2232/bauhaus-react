import { stackCardSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { StackCardBase, type StackCardBaseProps } from "../../_base/StackCard/StackCardBase.js";

export type StackCardSwissProps = Omit<StackCardBaseProps, "classes">;

/** Swiss list card with one 2px accent spine. */
export function StackCardSwiss(props: StackCardSwissProps) {
  const { root, spine, body, action } = stackCardSwissRecipe();
  return (
    <StackCardBase
      {...props}
      classes={{ root: toClassName(root), spine: toClassName(spine), body: toClassName(body), action: toClassName(action) }}
    />
  );
}
