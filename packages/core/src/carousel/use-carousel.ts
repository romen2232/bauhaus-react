import { useControlledState } from "react-stately/useControlledState";

type Options = { count: number; index?: number; defaultIndex?: number; onIndexChange?: (index: number) => void };

/**
 * The current slide of a carousel, controlled or not. The returned `index` is always clamped to the slides that
 * exist, so an out-of-range prop or a shrinking slide list never leaves the carousel past its end.
 */
export function useCarousel({ count, index, defaultIndex = 0, onIndexChange }: Options) {
  const [raw, setRaw] = useControlledState<number>(index as number, defaultIndex, onIndexChange);
  const last = Math.max(count - 1, 0);
  const current = Math.min(Math.max(raw, 0), last);
  const go = (next: number) => setRaw(Math.min(Math.max(next, 0), last));
  return {
    index: current,
    canPrev: current > 0,
    canNext: current < last,
    prev: () => go(current - 1),
    next: () => go(current + 1),
    go,
  };
}
