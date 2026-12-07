import { CAROUSEL_GLYPH, carouselSwissRecipe } from "@bauhaus/core";
import type { CarouselOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { CarouselBase } from "../../_base/Carousel/CarouselBase";
import { IconButtonSwiss } from "../IconButtonSwiss/IconButtonSwiss";

export type CarouselSwissProps = CarouselOwnProps & NativeViewExtras & NativeRefExtras;

/** Swiss slide carousel with a paged swipe, square arrows and an index + progress pager. */
export function CarouselSwiss(props: CarouselSwissProps) {
  return (
    <CarouselBase
      {...props}
      recipe={carouselSwissRecipe()} progressStyle={{ height: 1 }}
      renderButton={({ direction, label, disabled, onPress }) => (
        <IconButtonSwiss aria-label={label} variant="outline" size="md" disabled={disabled} onPress={onPress}>
          {CAROUSEL_GLYPH[direction]}
        </IconButtonSwiss>
      )}
    />
  );
}
