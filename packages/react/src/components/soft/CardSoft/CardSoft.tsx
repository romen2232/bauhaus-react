import { cardSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { CardBase, type CardBaseProps } from "../../_base/Card/CardBase.js";

export type CardSoftProps = Omit<CardBaseProps, "classes">;

// Web-only selector: nested controls default to an ink focus ring, invisible on charcoal, so switch them to paper.
const NESTED_FOCUS = "[&_:focus-visible]:outline-bh-paper";

/** Soft content panel: rounded charcoal surface with paper text. */
export function CardSoft(props: CardSoftProps) {
  const { root, header, body, footer } = cardSoftRecipe({ linked: props.href !== undefined });
  return (
    <CardBase
      {...props}
      classes={{ root: cn(toClassName(root), NESTED_FOCUS), header: toClassName(header), body: toClassName(body), footer: toClassName(footer) }}
    />
  );
}
