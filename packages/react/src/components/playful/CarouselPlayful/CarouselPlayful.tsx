"use client";
import { carouselPlayfulRecipe, CAROUSEL_GLYPH } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { CarouselBase, type CarouselBaseProps } from "../../_base/Carousel/CarouselBase.js";
import { IconButtonPlayful } from "../IconButtonPlayful/IconButtonPlayful.js";

export type CarouselPlayfulProps = Omit<CarouselBaseProps, "classes" | "renderButton">;

const R = carouselPlayfulRecipe();
const CLASSES = {
  root: toClassName(R.root),
  viewport: toClassName(R.viewport),
  track: toClassName(R.track),
  slide: toClassName(R.slide),
  controls: toClassName(R.controls),
  pager: toClassName(R.pager),
};

/** Slide carousel with round outline arrows and an index + progress pager (aboutUs, Mijonju). */
export function CarouselPlayful(props: CarouselPlayfulProps) {
  return (
    <CarouselBase
      {...props}
      classes={CLASSES}
      renderButton={({ direction, label, disabled, onClick }) => (
        <IconButtonPlayful aria-label={label} variant="outline" disabled={disabled} onClick={onClick}>
          {CAROUSEL_GLYPH[direction]}
        </IconButtonPlayful>
      )}
    />
  );
}
