"use client";
import { carouselSwissRecipe, CAROUSEL_GLYPH } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { cn } from "../../../lib/cn.js";
import { CarouselBase, type CarouselBaseProps } from "../../_base/Carousel/CarouselBase.js";
import { IconButtonSwiss } from "../IconButtonSwiss/IconButtonSwiss.js";

export type CarouselSwissProps = Omit<CarouselBaseProps, "classes" | "renderButton">;

const R = carouselSwissRecipe();
const CLASSES = {
  root: toClassName(R.root),
  viewport: toClassName(R.viewport),
  track: toClassName(R.track),
  slide: toClassName(R.slide),
  controls: toClassName(R.controls),
  pager: cn(toClassName(R.pager), "[&>span]:font-bh-grotesk [&>div]:h-px"), // web-only: style the counter and rule children
};

/** Swiss carousel with outlined square arrows and a grotesk index plus hairline progress rule. */
export function CarouselSwiss(props: CarouselSwissProps) {
  return (
    <CarouselBase
      {...props}
      classes={CLASSES}
      renderButton={({ direction, label, disabled, onClick }) => (
        <IconButtonSwiss
          aria-label={label}
          variant="outline"
          size="md"
          disabled={disabled}
          onClick={onClick}
        >
          {CAROUSEL_GLYPH[direction]}
        </IconButtonSwiss>
      )}
    />
  );
}
