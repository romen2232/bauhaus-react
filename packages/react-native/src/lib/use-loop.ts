import { useEffect } from "react";
import { Easing, cancelAnimation, useReducedMotion, useSharedValue, withRepeat, withTiming, type SharedValue } from "react-native-reanimated";

/**
 * A progress value that loops from 0 to 1 every `durationMs` while `run` is true. It does not start
 * under reduced motion, and the loop is cancelled when it stops or the component unmounts.
 */
export function useLoop(run: boolean, durationMs: number): SharedValue<number> {
  const progress = useSharedValue(0);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (!run || reducedMotion) {
      cancelAnimation(progress);
      progress.value = 0;
      return;
    }
    progress.value = 0;
    progress.value = withRepeat(withTiming(1, { duration: durationMs, easing: Easing.linear }), -1, false);
    return () => cancelAnimation(progress);
  }, [run, reducedMotion, durationMs, progress]);

  return progress;
}
