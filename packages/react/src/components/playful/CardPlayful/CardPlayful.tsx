import { cardPlayfulRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { CardBase, type CardBaseProps } from "../../_base/Card/CardBase.js";

export type CardPlayfulProps = Omit<CardBaseProps, "classes">;

/** Sharp content panel with an ink border and hard shadow. */
export function CardPlayful(props: CardPlayfulProps) {
  const { root, header, body, footer } = cardPlayfulRecipe({ linked: props.href !== undefined });
  return (
    <CardBase
      {...props}
      classes={{ root: toClassName(root), header: toClassName(header), body: toClassName(body), footer: toClassName(footer) }}
    />
  );
}
