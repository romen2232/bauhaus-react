import { CAROUSEL_GLYPH, carouselSoftRecipe } from "@bauhaus/core";
import type { CarouselOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { CarouselBase } from "../../_base/Carousel/CarouselBase";
import { IconButtonSoft } from "../IconButtonSoft/IconButtonSoft";

export type CarouselSoftProps = CarouselOwnProps & NativeViewExtras & NativeRefExtras;

/** Soft slide carousel with a paged swipe, round arrows and an index + progress pager. */
export function CarouselSoft(props: CarouselSoftProps) {
  return (
    <CarouselBase
      {...props}
      recipe={carouselSoftRecipe()}
      renderButton={({ direction, label, disabled, onPress }) => (
        <IconButtonSoft aria-label={label} disabled={disabled} onPress={onPress}>
          {CAROUSEL_GLYPH[direction]}
        </IconButtonSoft>
      )}
    />
  );
}
