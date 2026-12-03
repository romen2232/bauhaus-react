import { cardSwissRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { CardBase, type CardBaseProps } from "../../_base/Card/CardBase.js";

export type CardSwissProps = Omit<CardBaseProps, "classes">;

/** Swiss hairline content panel; with `href`, only its border colour changes on hover. */
export function CardSwiss(props: CardSwissProps) {
  const { root, header, body, footer } = cardSwissRecipe({ linked: props.href !== undefined });
  return (
    <CardBase
      {...props}
      classes={{ root: toClassName(root), header: toClassName(header), body: toClassName(body), footer: toClassName(footer) }}
    />
  );
}
