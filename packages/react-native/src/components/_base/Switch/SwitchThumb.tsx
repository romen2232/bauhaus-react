import type { SlotRecipe } from "@bauhaus/core";
import { useEffect } from "react";
import { View } from "react-native";
import Animated, { useAnimatedStyle, useReducedMotion, useSharedValue, withTiming } from "react-native-reanimated";
import { toStyle } from "../../../adapter/to-style";

/** Thumb slide, matching the web `duration-150`. */
const THUMB_MS = 150;

/** Internal: the switch thumb. It slides to its checked offset, or jumps there when the user prefers reduced motion. */
export function SwitchThumb({ recipe, checked, testID }: { recipe: SlotRecipe; checked: boolean; testID?: string }) {
  const reduced = useReducedMotion();
  const { container } = toStyle(recipe, { pressed: false, reducedMotion: reduced, checked });
  const target = checked ? (recipe.on?.checked?.translateX ?? recipe.box.translateX ?? 0) : (recipe.box.translateX ?? 0);
  const x = useSharedValue(target);
  useEffect(() => {
    x.value = reduced ? target : withTiming(target, { duration: THUMB_MS });
  }, [x, target, reduced]);
  const animated = useAnimatedStyle(() => ({ transform: [{ translateX: x.value }] }));
  if (reduced) return <View testID={testID} style={container} />;
  const { transform: _static, ...rest } = container;
  return <Animated.View testID={testID} style={[rest, animated]} />;
}
