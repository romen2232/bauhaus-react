import { cardSoftRecipe } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { DARK_SURFACE_RING, LIGHT_SURFACE_RING } from "../../../lib/styles.js";
import { CardBase, type CardBaseProps } from "../../_base/Card/CardBase.js";

export type CardSoftProps = Omit<CardBaseProps, "classes">;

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
        // Rings: paper in the charcoal header, ink in the paper body and footer, even inside a dark surface.
        // The root sets none: a linked card draws its ring outside itself, on whatever surface it sits on.
        root: toClassName(r.root),
        header: cn(toClassName(r.header), DARK_SURFACE_RING),
        body: cn(toClassName(r.body), LIGHT_SURFACE_RING),
        footer: cn(toClassName(r.footer), LIGHT_SURFACE_RING),
        decor: toClassName(r.decor),
        cap: toClassName(r.cap),
      }}
    />
  );
}
