"use client";
import { carouselSoftRecipe, CAROUSEL_GLYPH } from "@bauhaus/core";
import { toClassName } from "../../../adapter/to-class-name.js";
import { CarouselBase, type CarouselBaseProps } from "../../_base/Carousel/CarouselBase.js";
import { IconButtonSoft } from "../IconButtonSoft/IconButtonSoft.js";

export type CarouselSoftProps = Omit<CarouselBaseProps, "classes" | "renderButton">;

const R = carouselSoftRecipe();
const CLASSES = {
  root: toClassName(R.root),
  viewport: toClassName(R.viewport),
  track: toClassName(R.track),
  slide: toClassName(R.slide),
  controls: toClassName(R.controls),
  pager: toClassName(R.pager),
};

/** Soft slide carousel: rounded slides, charcoal round arrows, index + progress pager (Mobile). */
export function CarouselSoft(props: CarouselSoftProps) {
  return (
    <CarouselBase
      {...props}
      classes={CLASSES}
      renderButton={({ direction, label, disabled, onClick }) => (
        <IconButtonSoft aria-label={label} disabled={disabled} onClick={onClick}>
          {CAROUSEL_GLYPH[direction]}
        </IconButtonSoft>
      )}
    />
  );
}
