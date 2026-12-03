import { act, renderHook } from "@testing-library/react-native";
import { useExitPresence } from "./use-exit-presence";

beforeEach(() => jest.useFakeTimers());
afterEach(() => jest.useRealTimers());

it("stays mounted for the duration after closing", async () => {
  const { result, rerender } = await renderHook(({ open }: { open: boolean }) => useExitPresence(open, 200), { initialProps: { open: true } });
  expect(result.current).toEqual({ mounted: true, closing: false });
  await rerender({ open: false });
  expect(result.current).toEqual({ mounted: true, closing: true });
  await act(async () => void jest.advanceTimersByTime(199));
  expect(result.current.mounted).toBe(true);
  await act(async () => void jest.advanceTimersByTime(1));
  expect(result.current).toEqual({ mounted: false, closing: false });
});

it("unmounts at once with a zero duration", async () => {
  const { result, rerender } = await renderHook(({ open }: { open: boolean }) => useExitPresence(open, 0), { initialProps: { open: true } });
  await rerender({ open: false });
  expect(result.current.mounted).toBe(false);
});

it("is unmounted when it starts closed", async () => {
  const { result } = await renderHook(() => useExitPresence(false, 200));
  expect(result.current.mounted).toBe(false);
});
