import { renderHook } from "@testing-library/react-native";
import { cancelAnimation, useReducedMotion, withRepeat } from "react-native-reanimated";
import { useLoop } from "./use-loop";

jest.mock("react-native-reanimated", () => ({
  useReducedMotion: jest.fn(() => false),
  useSharedValue: (v: number) => require("react").useRef({ value: v }).current,
  withTiming: jest.fn((to: number, config: unknown) => ({ to, config })),
  withRepeat: jest.fn((anim: unknown, reps: number, reverse: boolean) => ({ anim, reps, reverse })),
  cancelAnimation: jest.fn(),
  Easing: { linear: "linear" },
}));

beforeEach(() => {
  jest.clearAllMocks();
  (useReducedMotion as jest.Mock).mockReturnValue(false);
});

describe("useLoop", () => {
  it("starts an endless 0 to 1 loop of the given duration", async () => {
    const { result } = await renderHook(() => useLoop(true, 8000));
    expect(withRepeat).toHaveBeenCalledTimes(1);
    expect((withRepeat as jest.Mock).mock.calls[0]).toEqual([{ to: 1, config: { duration: 8000, easing: "linear" } }, -1, false]);
    expect(result.current.value).toEqual(expect.objectContaining({ reps: -1 }));
  });

  it("does not start when run is false", async () => {
    await renderHook(() => useLoop(false, 8000));
    expect(withRepeat).not.toHaveBeenCalled();
  });

  it("does not start under reduced motion", async () => {
    (useReducedMotion as jest.Mock).mockReturnValue(true);
    const { result } = await renderHook(() => useLoop(true, 8000));
    expect(withRepeat).not.toHaveBeenCalled();
    expect(result.current.value).toBe(0);
  });

  it("cancels the loop on unmount", async () => {
    const { unmount } = await renderHook(() => useLoop(true, 8000));
    (cancelAnimation as jest.Mock).mockClear();
    await unmount();
    expect(cancelAnimation).toHaveBeenCalled();
  });

  it("stops when run turns false", async () => {
    const { rerender } = await renderHook((p: { run: boolean }) => useLoop(p.run, 8000), { initialProps: { run: true } });
    (cancelAnimation as jest.Mock).mockClear();
    await rerender({ run: false });
    expect(cancelAnimation).toHaveBeenCalled();
  });
});
