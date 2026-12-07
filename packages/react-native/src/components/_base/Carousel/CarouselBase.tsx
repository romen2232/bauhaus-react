import { CAROUSEL_LABELS, carouselStatus, useCarousel } from "@bauhaus/core";
import type { CarouselOwnProps, CarouselRecipe } from "@bauhaus/core";
import { Children, useEffect, useRef, useState, type ComponentRef, type ReactNode } from "react";
import { AccessibilityInfo, ScrollView, useWindowDimensions, View, type LayoutChangeEvent, type NativeScrollEvent, type NativeSyntheticEvent } from "react-native";
import { useReducedMotion } from "react-native-reanimated";
import { toStyle } from "../../../adapter/to-style";
import type { NativeViewExtras, ViewRef } from "../../../lib/native-extras";
import { IndexCounter } from "../../primitives/IndexCounter/IndexCounter";
import { ProgressRule } from "../../primitives/ProgressRule/ProgressRule";

export type CarouselButtonProps = { direction: "prev" | "next"; label: string; disabled: boolean; onPress: () => void };

export type CarouselBaseProps = CarouselOwnProps &
  NativeViewExtras & {
    recipe: CarouselRecipe;
    /** Renders the previous/next control with the look's icon button. */
    renderButton: (props: CarouselButtonProps) => ReactNode;
    /** Style of the progress rule inside the pager (Swiss draws a hairline). */
    progressStyle?: object;
    /** The carousel's root `View`. */
    ref?: ViewRef;
  };

const rest = { pressed: false, reducedMotion: false };

/**
 * Internal: a paged carousel. A horizontal paging `ScrollView` of slides (swipe exists only on native), previous/next
 * buttons, and an index + progress pager. Off-screen slides are hidden from screen readers, and a button press
 * announces "Slide n of m". Reduced motion jumps instead of scrolling. `ref` is the root `View`.
 */
export function CarouselBase({ recipe, label, children, index, defaultIndex, onIndexChange, renderButton, progressStyle, style, testID, ref }: CarouselBaseProps) {
  const slides = Children.toArray(children);
  const count = slides.length;
  const carousel = useCarousel({ count, index, defaultIndex, onIndexChange });
  const current = carousel.index;
  const reducedMotion = useReducedMotion();
  const { width: windowWidth } = useWindowDimensions();
  const [width, setWidth] = useState(0);
  const pageWidth = width > 0 ? width : windowWidth;
  const scroller = useRef<ComponentRef<typeof ScrollView>>(null);

  useEffect(() => {
    if (width > 0) scroller.current?.scrollTo({ x: current * width, animated: !reducedMotion });
  }, [current, width, reducedMotion]);

  const press = (next: number) => {
    const target = Math.min(Math.max(next, 0), Math.max(count - 1, 0));
    carousel.go(target);
    AccessibilityInfo.announceForAccessibility(carouselStatus(target, count));
  };
  const onMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (width > 0) carousel.go(Math.round(e.nativeEvent.contentOffset.x / width));
  };

  const root = toStyle(recipe.root, rest);
  const viewport = toStyle(recipe.viewport, rest);
  const slide = toStyle(recipe.slide, rest);
  const controls = toStyle(recipe.controls, rest);
  const pager = toStyle(recipe.pager, rest);
  return (
    <View ref={ref} accessibilityLabel={label} testID={testID} style={[root.container, style]}>
      <ScrollView
        ref={scroller}
        testID={testID ? `${testID}-viewport` : undefined}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onLayout={(e: LayoutChangeEvent) => setWidth(e.nativeEvent.layout.width)}
        onMomentumScrollEnd={onMomentumScrollEnd}
        style={viewport.container}
      >
        {slides.map((child, i) => (
          <View
            key={i}
            testID={testID ? `${testID}-slide-${i}` : undefined}
            accessibilityElementsHidden={i === current ? undefined : true}
            importantForAccessibility={i === current ? "auto" : "no-hide-descendants"}
            style={[slide.container, { width: pageWidth }]}
          >
            {child}
          </View>
        ))}
      </ScrollView>
      <View style={controls.container}>
        {renderButton({ direction: "prev", label: CAROUSEL_LABELS.prev, disabled: !carousel.canPrev, onPress: () => press(current - 1) })}
        <View style={pager.container}>
          <IndexCounter current={count === 0 ? 0 : current + 1} total={count} />
          <ProgressRule value={count === 0 ? 0 : (current + 1) / count} color="ink" style={[{ flex: 1 }, progressStyle]} />
        </View>
        {renderButton({ direction: "next", label: CAROUSEL_LABELS.next, disabled: !carousel.canNext, onPress: () => press(current + 1) })}
      </View>
    </View>
  );
}
