import { act, renderHook } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { carouselStatus } from "./constants.ts";
import { useCarousel } from "./use-carousel.ts";

describe("useCarousel", () => {
  it("clamps an out-of-range controlled index to the last slide (Review Focus 4)", () => {
    const { result } = renderHook(() => useCarousel({ count: 3, index: 9 }));
    expect(result.current.index).toBe(2);
    expect(result.current.canNext).toBe(false);
    expect(result.current.canPrev).toBe(true);
  });
  it("clamps when the slide count shrinks below the current index", () => {
    const { result, rerender } = renderHook(({ count }) => useCarousel({ count, defaultIndex: 4 }), { initialProps: { count: 5 } });
    expect(result.current.index).toBe(4);
    rerender({ count: 2 });
    expect(result.current.index).toBe(1);
  });
  it("has nothing to move to with one slide or none", () => {
    const one = renderHook(() => useCarousel({ count: 1 })).result.current;
    expect([one.canPrev, one.canNext]).toEqual([false, false]);
    const none = renderHook(() => useCarousel({ count: 0 })).result.current;
    expect(none.index).toBe(0);
    expect([none.canPrev, none.canNext]).toEqual([false, false]);
  });
  it("moves uncontrolled and reports the new index", () => {
    const onIndexChange = vi.fn();
    const { result } = renderHook(() => useCarousel({ count: 3, onIndexChange }));
    act(() => result.current.next());
    expect(result.current.index).toBe(1);
    expect(onIndexChange).toHaveBeenCalledWith(1);
    act(() => result.current.prev());
    expect(result.current.index).toBe(0);
  });
  it("a controlled carousel only reports until the parent changes it", () => {
    const onIndexChange = vi.fn();
    const { result } = renderHook(() => useCarousel({ count: 3, index: 0, onIndexChange }));
    act(() => result.current.next());
    expect(onIndexChange).toHaveBeenCalledWith(1);
    expect(result.current.index).toBe(0);
  });
  it("go clamps its target", () => {
    const { result } = renderHook(() => useCarousel({ count: 3 }));
    act(() => result.current.go(99));
    expect(result.current.index).toBe(2);
  });
});

describe("carouselStatus", () => {
  it("reads one-based and handles no slides", () => {
    expect(carouselStatus(1, 3)).toBe("Slide 2 of 3");
    expect(carouselStatus(0, 0)).toBe("Slide 0 of 0");
  });
});
