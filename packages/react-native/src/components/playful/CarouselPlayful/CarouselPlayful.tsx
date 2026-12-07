import { CAROUSEL_GLYPH, carouselPlayfulRecipe } from "@bauhaus/core";
import type { CarouselOwnProps } from "@bauhaus/core";
import type { NativeViewExtras, NativeRefExtras } from "../../../lib/native-extras";
import { CarouselBase } from "../../_base/Carousel/CarouselBase";
import { IconButtonPlayful } from "../IconButtonPlayful/IconButtonPlayful";

export type CarouselPlayfulProps = CarouselOwnProps & NativeViewExtras & NativeRefExtras;

/** Playful slide carousel with a paged swipe, round arrows and an index + progress pager. */
export function CarouselPlayful(props: CarouselPlayfulProps) {
  return (
    <CarouselBase
      {...props}
      recipe={carouselPlayfulRecipe()}
      renderButton={({ direction, label, disabled, onPress }) => (
        <IconButtonPlayful aria-label={label} variant="outline" disabled={disabled} onPress={onPress}>
          {CAROUSEL_GLYPH[direction]}
        </IconButtonPlayful>
      )}
    />
  );
}
