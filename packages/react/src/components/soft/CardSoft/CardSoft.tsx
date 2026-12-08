import { cardSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { CardBase, type CardBaseProps } from "../../_base/Card/CardBase.js";

export type CardSoftProps = Omit<CardBaseProps, "classes">;

// Web-only selector: header controls default to an ink focus ring, invisible on charcoal, so switch them to paper.
const HEADER_FOCUS = "[&_:focus-visible]:outline-bh-paper";

/**
 * Soft content panel: a rounded paper surface with a charcoal outline, so nested controls keep their light-ground
 * colours. The header is a charcoal block with paper text and a decorative red circle; without a header the card
 * shows a thin charcoal band. With `href` it is one link that turns white with an ink outline on hover.
 */
export function CardSoft(props: CardSoftProps) {
  const r = cardSoftRecipe({ linked: props.href !== undefined });
  return (
    <CardBase
      {...props}
      classes={{
        root: toClassName(r.root),
        header: cn(toClassName(r.header), HEADER_FOCUS),
        body: toClassName(r.body),
        footer: toClassName(r.footer),
        decor: toClassName(r.decor),
        cap: toClassName(r.cap),
      }}
    />
  );
}
