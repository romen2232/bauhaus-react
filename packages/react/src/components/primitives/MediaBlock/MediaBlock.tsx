import type { MediaBlockOwnProps } from "@bauhaus/core";
import type { ComponentProps } from "react";
import { cn } from "../../../lib/cn.js";
import { BG_CLASSES } from "../../../lib/palette.js";

export type MediaBlockProps = Omit<ComponentProps<"div">, "color"> & MediaBlockOwnProps;

/**
 * Black-and-white image placed over a flat colour block (aboutUs, Mobile). The image covers the block,
 * so use a cut-out (transparent background): the colour shows only through transparent areas.
 */
export function MediaBlock({ src, alt, color = "blue", className, ...props }: MediaBlockProps) {
  return (
    <div className={cn("relative", className)} {...props}>
      <div aria-hidden="true" className={cn("absolute inset-x-0 top-1/4 bottom-0", BG_CLASSES[color])} />
      <img src={src} alt={alt} className="relative block w-full object-cover grayscale" />
    </div>
  );
}
